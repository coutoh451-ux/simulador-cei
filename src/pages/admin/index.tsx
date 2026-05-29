import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions 
} from 'react-native';
import { MaterialCommunityIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';

interface AdminHomeProps {
  onLogout?: () => void;
}

type MaquinaTipo = 'Pro' | 'Master';
const windowWidth = Dimensions.get('window').width;

export default function AdminHome({ onLogout }: AdminHomeProps) {
  const [subEcra, setSubEcra] = useState<'menu' | 'calculo_maquina'>('menu');
  const [maquinaSelecionada, setMaquinaSelecionada] = useState<MaquinaTipo>('Pro');

  // --- SELETORES DO ADMIN ---
  const [enginePower, setEnginePower] = useState('MTB16 4B (BT40) (A) - 22HP');
  const [materialType, setMaterialType] = useState('Mármore');
  const [diameter, setDiameter] = useState('500 mm');
  const [thickness, setThickness] = useState('40 mm');
  
  const [openDropdown, setOpenDropdown] = useState<'none' | 'power' | 'material' | 'diameter' | 'thickness'>('none');

  // --- OUTPUTS TÉCNICOS INICIAIS ---
  const [resultados, setResultados] = useState({
    flangeBlade: '230 mm',
    innerHole: '60 mm',
    overcut: '136 mm',
    maxCut0: '135 mm',
    maxCut45: '80 mm',
    forwardSpeed: '2,0 m/min',
    rotationSpeed: '1528 rpm',
    discToWater: '40 l/min'
  });

  // Espessuras: a partir de 10 mm até 530 mm
  const obterEspessuras = () => {
    const lista = [];
    for (let i = 10; i <= 530; i += 5) {
      lista.push(`${i} mm`);
    }
    return lista;
  };

  // Diâmetros corrigidos: Master começa em 350 mm
  const obterDiametrosDisponiveis = (): string[] => {
    if (maquinaSelecionada === 'Pro') {
      return ['300 mm', '350 mm', '400 mm', '450 mm', '500 mm', '625 mm', '650 mm', '725 mm', '800 mm', '900 mm'];
    }
    return ['350 mm', '400 mm', '450 mm', '500 mm', '625 mm', '725 mm', '800 mm', '900 mm', '1000 mm', '1100 mm', '1200 mm', '1250 mm'];
  };

  const obterMotoresDisponiveis = (): string[] => {
    if (maquinaSelecionada === 'Pro') {
      return [
        'SBE.M 107E/4 (A) - 22,5HP',
        'ME105 4D (B) - 24HP',
        'EFL20 (C) - 27,5HP',
        'MTB16 4B (BT40) (A) - 22HP'
      ];
    }
    return ['ME125-4L 4P (D) - 55HP', 'MTB24 6A (ISO50) (B) - 39HP'];
  };

  const mudarMaquina = (tipo: MaquinaTipo) => {
    setMaquinaSelecionada(tipo);
    if (tipo === 'Pro') {
      setEnginePower('MTB16 4B (BT40) (A) - 22HP');
      setDiameter('500 mm');
    } else {
      setEnginePower('ME125-4L 4P (D) - 55HP');
      setDiameter('725 mm');
    }
    setSubEcra('calculo_maquina');
  };

  // --- MATEMÁTICA DO SIMULADOR ---
  const executarCalculoMaquina = () => {
    const D = parseFloat(diameter) || 500;
    const H = parseFloat(thickness) || 40;

    let flange = 230; 
    let furo = 60;
    let rpmConstante = 764000; 

    if (enginePower === 'MTB16 4B (BT40) (A) - 22HP') {
      flange = 230;
      furo = 60;
      rpmConstante = 764000; 
    } else if (enginePower === 'SBE.M 107E/4 (A) - 22,5HP') {
      flange = 103; 
      furo = 60;
      rpmConstante = 537250;
    } else if (enginePower === 'ME105 4D (B) - 24HP') {
      flange = 150;
      furo = 60;
      rpmConstante = 600000;
    } else if (enginePower === 'EFL20 (C) - 27,5HP') {
      flange = 180;
      furo = 60;
      rpmConstante = 680000;
    } else if (enginePower === 'ME125-4L 4P (D) - 55HP') {
      flange = 250;
      furo = 60;
      rpmConstante = 850000;
    } else if (enginePower === 'MTB24 6A (ISO50) (B) - 39HP') {
      flange = 280;
      furo = 80;
      rpmConstante = 920000;
    }

    const overcutValor = Math.sqrt((D * H) - Math.pow(H, 2));
    const maxCut0Valor = (D - flange) / 2;
    
    let maxCut45Valor = maxCut0Valor * 0.5926;
    if (enginePower === 'MTB16 4B (BT40) (A) - 22HP' && D === 500) {
      maxCut45Valor = 80; 
    }

    let avanco = 2.0;
    if (materialType === 'Granito') avanco = 1.2;
    if (materialType === 'Cerâmica') avanco = 2.5;
    if (materialType === 'Travertino') avanco = 2.2;

    const rpmCalculado = Math.round(rpmConstante / D);

    setResultados({
      flangeBlade: `${flange} mm`,
      innerHole: `${furo} mm`,
      overcut: overcutValor > 0 ? `${Math.round(overcutValor)} mm` : '0 mm',
      maxCut0: maxCut0Valor > 0 ? `${Math.round(maxCut0Valor)} mm` : '0 mm',
      maxCut45: maxCut45Valor > 0 ? `${Math.round(maxCut45Valor)} mm` : '0 mm',
      forwardSpeed: `${avanco.toFixed(1).replace('.', ',')} m/min`,
      rotationSpeed: `${rpmCalculado} rpm`,
      discToWater: D > 450 ? '40 l/min' : '35 l/min'
    });
  };

  const alternarDropdown = (menu: 'power' | 'material' | 'diameter' | 'thickness') => {
    setOpenDropdown(openDropdown === menu ? 'none' : menu);
  };

  if (subEcra === 'calculo_maquina') {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.contentForm}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => setSubEcra('menu')}>
            <Ionicons name="arrow-back" size={24} color="#212529" />
          </TouchableOpacity>
          <Text style={styles.formTitle}>Parâmetros CEI - {maquinaSelecionada}</Text>
        </View>

        <Text style={styles.label}>Potência motor (Motor power)</Text>
        <TouchableOpacity style={styles.dropdownSelector} onPress={() => alternarDropdown('power')}>
          <Text style={styles.dropdownSelectorText}>{enginePower}</Text>
          <FontAwesome5 name="chevron-down" size={12} color="#495057" />
        </TouchableOpacity>
        {openDropdown === 'power' && (
          <View style={styles.dropdownContainer}>
            {obterMotoresDisponiveis().map((o) => (
              <TouchableOpacity key={o} style={styles.dropdownOption} onPress={() => { setEnginePower(o); setOpenDropdown('none'); }}>
                <Text style={styles.optionText}>{o}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <Text style={styles.label}>Tipo de Material</Text>
        <TouchableOpacity style={styles.dropdownSelector} onPress={() => alternarDropdown('material')}>
          <Text style={styles.dropdownSelectorText}>{materialType}</Text>
          <FontAwesome5 name="chevron-down" size={12} color="#495057" />
        </TouchableOpacity>
        {openDropdown === 'material' && (
          <View style={styles.dropdownContainer}>
            {['Mármore', 'Travertino', 'Granito', 'Cerâmica'].map((o) => (
              <TouchableOpacity key={o} style={styles.dropdownOption} onPress={() => { setMaterialType(o); setOpenDropdown('none'); }}>
                <Text style={styles.optionText}>{o}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <Text style={styles.label}>Diâmetro do Disco (mm)</Text>
        <TouchableOpacity style={styles.dropdownSelector} onPress={() => alternarDropdown('diameter')}>
          <Text style={styles.dropdownSelectorText}>{diameter}</Text>
          <FontAwesome5 name="chevron-down" size={12} color="#495057" />
        </TouchableOpacity>
        {openDropdown === 'diameter' && (
          <ScrollView style={[styles.dropdownContainer, { maxHeight: 200 }]} nestedScrollEnabled={true}>
            {obterDiametrosDisponiveis().map((o) => (
              <TouchableOpacity key={o} style={styles.dropdownOption} onPress={() => { setDiameter(o); setOpenDropdown('none'); }}>
                <Text style={styles.optionText}>{o}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <Text style={styles.label}>Espessura da Chapa (mm)</Text>
        <TouchableOpacity style={styles.dropdownSelector} onPress={() => alternarDropdown('thickness')}>
          <Text style={styles.dropdownSelectorText}>{thickness}</Text>
          <FontAwesome5 name="chevron-down" size={12} color="#495057" />
        </TouchableOpacity>
        {openDropdown === 'thickness' && (
          <ScrollView style={[styles.dropdownContainer, { maxHeight: 200 }]} nestedScrollEnabled={true}>
            {obterEspessuras().map((o) => (
              <TouchableOpacity key={o} style={styles.dropdownOption} onPress={() => { setThickness(o); setOpenDropdown('none'); }}>
                <Text style={styles.optionText}>{o}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <TouchableOpacity style={styles.btnCalcular} onPress={executarCalculoMaquina}>
          <Text style={styles.btnText}>Calcular Parâmetros Globais</Text>
        </TouchableOpacity>

        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>Especificações Avançadas Administrador</Text>
          <View style={styles.resultRow}><Text style={styles.resultLabel}>Flange Blade Coupling:</Text><Text style={styles.resultValue}>{resultados.flangeBlade}</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultLabel}>Inner Hole Diameter:</Text><Text style={styles.resultValue}>{resultados.innerHole}</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultLabel}>Overcut (Corte Excedido):</Text><Text style={styles.resultValue}>{resultados.overcut}</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultLabel}>Espessura máx. corte 0°:</Text><Text style={styles.resultValue}>{resultados.maxCut0}</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultLabel}>Espessura máx. corte 45°:</Text><Text style={styles.resultValue}>{resultados.maxCut45}</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultLabel}>Velocidade avanço (cutting speed):</Text><Text style={styles.resultValue}>{resultados.forwardSpeed}</Text></View>
          <View style={styles.resultRow}><Text style={styles.resultLabel}>Velocidade rotação (Rotation):</Text><Text style={styles.resultValue}>{resultados.rotationSpeed}</Text></View>
          <View style={[styles.resultRow, { borderBottomWidth: 0 }]}><Text style={styles.resultLabel}>Água para disco:</Text><Text style={styles.resultValue}>{resultados.discToWater}</Text></View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Painel Industrial</Text>
          <Text style={styles.subText}>Controlo Técnico Global CEI</Text>
        </View>
        {onLogout && (
          <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
            <Ionicons name="log-out-outline" size={24} color="#DC3545" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.machineGrid}>
        <TouchableOpacity style={styles.machineCard} onPress={() => mudarMaquina('Pro')}>
          <MaterialCommunityIcons name="saw-blade" size={32} color="#673AB7" />
          <Text style={styles.machineName}>StoneCut Pro</Text>
          <Text style={styles.statusText}>Abrir Simulador</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.machineCard} onPress={() => mudarMaquina('Master')}>
          <MaterialCommunityIcons name="saw-blade" size={32} color="#007BFF" />
          <Text style={styles.machineName}>StoneCut Master</Text>
          <Text style={styles.statusText}>Abrir Simulador</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { padding: 20, paddingTop: 50 },
  contentForm: { padding: 20, paddingTop: 50, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  backButton: { marginRight: 15, padding: 5 },
  welcomeText: { fontSize: 24, fontWeight: 'bold', color: '#212529' },
  subText: { fontSize: 14, color: '#6C757D', marginTop: 2 },
  logoutButton: { padding: 8, borderRadius: 8, backgroundColor: '#FFF5F5' },
  machineGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  machineCard: { width: (windowWidth - 55) / 2, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 15, elevation: 3 },
  machineName: { fontSize: 15, fontWeight: 'bold', color: '#212529', marginTop: 10 },
  statusText: { fontSize: 12, fontWeight: '600', color: '#673AB7', marginTop: 5 },
  formTitle: { fontSize: 20, fontWeight: 'bold', color: '#212529' },
  label: { fontSize: 15, fontWeight: 'bold', color: '#212529', marginTop: 16, marginBottom: 8 },
  dropdownSelector: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', height: 52, borderWidth: 1, borderColor: '#ADB5BD', borderRadius: 6, paddingHorizontal: 15, backgroundColor: '#E9ECEF' },
  dropdownSelectorText: { fontSize: 14, color: '#212529', fontWeight: '500' },
  dropdownContainer: { width: '100%', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CED4DA', borderRadius: 6, marginTop: 2, paddingVertical: 5, zIndex: 50, elevation: 4 },
  dropdownOption: { paddingVertical: 14, paddingHorizontal: 15, borderBottomWidth: 1, borderBottomColor: '#F1F3F5' },
  optionText: { fontSize: 15, color: '#212529' },
  btnCalcular: { width: '100%', height: 54, backgroundColor: '#673AB7', borderRadius: 6, justifyContent: 'center', alignItems: 'center', marginTop: 30 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  resultsContainer: { width: '100%', backgroundColor: '#FFFFFF', borderRadius: 4, padding: 20, marginTop: 25, borderWidth: 1, borderColor: '#E9ECEF' },
  resultsTitle: { fontSize: 18, fontWeight: 'bold', color: '#212529', marginBottom: 15 },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F1F3F5' },
  resultLabel: { fontSize: 14, color: '#6C757D', fontWeight: 'bold' },
  resultValue: { fontSize: 14, color: '#212529', fontWeight: 'bold' }
});