import { StatusBar } from 'expo-status-bar';
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
      style={styles.keyboardContainer}
    >

      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar style="light" />
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.containerScrollView}>
          <Text style={styles.title}>Perfil</Text>

          <View style={styles.main}>
            <TouchableOpacity activeOpacity={0.5} style={styles.btnAlterarFoto}>
              <Image
                source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTycOv2SAjj1pj2OjNnyO_tYMWSu4FrOCdF6ESpr_o4nl5M-jD1PxKdYi5R&s=10' }}
                style={styles.avatar}
              />
              <Text style={styles.txtAlterar}>Alterar foto</Text>
            </TouchableOpacity>

            <View style={styles.inputsContainer}>
              <TextInput
                style={styles.input}
                selectionColor="#00b37E"
                placeholder='Seu nome'
                placeholderTextColor="#ccc"
              />
              <TextInput
                style={[styles.input, styles.inputDisable]}
                selectionColor="#00b37E"
                defaultValue='neymar@gmail.com'
                editable={false}
              />
            </View>

            <View style={styles.inputsContainer}>
              <Text style={styles.txtAlterarSenha}>Alterar senha</Text>
              <TextInput
                style={styles.input}
                selectionColor="#00b37E"
                placeholder='Senha antiga'
                placeholderTextColor="#ccc"
                secureTextEntry
              />
              <TextInput
                style={styles.input}
                selectionColor="#00b37E"
                placeholder='Nova senha'
                placeholderTextColor="#ccc"
                secureTextEntry
              />
            </View>

            <TouchableOpacity style={styles.btn}>
              <Text style={styles.txtAlterarSenha}>Atualizar</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: "#202024",
  },
  scrollView: {
    width: '100%',
  },
  containerScrollView: {
    flexGrow: 1,
    alignItems: 'center'
  },
  container: {
    flex: 1,
    backgroundColor: "#202024",
  },
  title: {
    fontSize: 40,
    color: "#fff",
    marginVertical: 24,
  },
  main: {
    flex: 1, // ocupa todo espaço disponível
    width: '100%',
    backgroundColor: '#121214',
    paddingTop: 24,
    paddingLeft: 40,
    paddingRight: 40,
  },
  btnAlterarFoto: {
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 148,
    height: 148,
    borderRadius: 148,
    borderWidth: 1, // largura da borda em px
    borderColor: '#ccc',
  },
  txtAlterar: {
    color: '#00b37E',
    fontSize: 16,
    fontWeight: 'bold'
  },
  txtAlterarSenha: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputsContainer: {
    marginTop: 36,
    gap: 16,
  },
  input: {
    backgroundColor: '#39393C',
    width: '100%',
    height: 46,
    borderRadius: 8,
    color: '#FFFFFF',
    fontSize: 16,
    paddingLeft: 16,
  },
  inputDisable: {
    backgroundColor: '#202024',
    color: '#a1a1a1',
  },
  btn: {
    height: 56,
    backgroundColor: "#00b37E",
    borderRadius: 8,
    marginTop: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
