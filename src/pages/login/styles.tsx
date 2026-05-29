import { StyleSheet, Dimensions } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  boxTop: {
    height: Dimensions.get('window').height * 0.3,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxMid: {
    height: Dimensions.get('window').height * 0.4,
    width: '100%',
    paddingHorizontal: 37,
  },
  boxBottom: {
    height: Dimensions.get('window').height * 0.3,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 80,
    height: 80,
  },
  text: {
    fontWeight: 'bold',
    marginTop: 40,
    fontSize: 18,
    color: '#000000',
  },
  titleInput: {
    marginLeft: 5,
    color: '#888888',
    marginTop: 20,
  },
  boxInput: {
    width: '100%',
    height: 40,
    borderWidth: 1,
    borderRadius: 40,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    backgroundColor: '#F0F0F0',
    borderColor: '#F0F0F0',
  },
  input: {
    height: '100%',
    width: '90%',
    marginLeft: 10,
  },
  button: {
    width: 250,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007BFF',
    borderRadius: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
  },
  textButton: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  textBottom: {
    fontSize: 16,
    color: '#888888',
    marginTop: 30,
  },
});

export default styles;