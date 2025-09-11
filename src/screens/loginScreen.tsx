import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import InputField from "../components/inputFields";
import CustomButton from "../components/customButtons";

export default function LoginScreen() {
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = () => {
    alert(`Login: ${login}\nSenha: ${senha}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Presença</Text>

      <InputField
        label="Login:"
        value={login}
        onChangeText={setLogin}
        placeholder="Digite seu login"
      />

      <InputField
        label="Senha:"
        value={senha}
        onChangeText={setSenha}
        placeholder="Digite sua senha"
        secureTextEntry
      />

      <CustomButton title="Logar" onPress={handleLogin} />
      <CustomButton title="Cadastrar Usuário" onPress={() => alert("Ir para cadastro")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#d3f1ecff",
    padding: 20,
  },
  titulo: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#36736aff",
    textShadowColor: "#000",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    textAlign: "center",
    marginBottom: 20,
  },
});








// import React, { useState } from "react";
// import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";

// export default function LoginScreen() {
//   const [login, setLogin] = useState("");
//   const [senha, setSenha] = useState("");

//   const handleLogin = () => {
//     alert(`Login: ${login}\nSenha: ${senha}`);
//   };

//   return (
//     <View style={styles.container}>

//         <Text style={styles.titulo}>Presença</Text>

//         {/* Linha do Login */}
//         <View style={styles.row}>
//             <Text style={styles.label}>Login:</Text>
//             <TextInput
//             style={styles.input}
//             placeholder="Digite seu login"
//             value={login}
//             onChangeText={setLogin}
//             />
//         </View>

//       {/* Linha da Senha */}
//         <View style={styles.row}>
//             <Text style={styles.label}>Senha:</Text>
//             <TextInput
//             style={styles.input}
//             placeholder="Digite sua senha"
//             secureTextEntry
//             value={senha}
//             onChangeText={setSenha}
//             />
//         </View>
//         <View>
//             <TouchableOpacity style={styles.botao} onPress={handleLogin}>
//                 <Text style={styles.botaoTexto}>Logar</Text>
//             </TouchableOpacity>
//         </View>
//         <View>
//             <TouchableOpacity
//                 style={[styles.botao]}
//                 onPress={() => alert("Ir para cadastro")}
//             >
//                 <Text style={styles.botaoTexto}>Cadastrar Usuário</Text>
//             </TouchableOpacity>
//         </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#d3f1ecff", // cor clara tipo Bootstrap
//     padding: 20,
//   },
//   titulo: {
//     fontSize: 36,             // tamanho grande
//     fontWeight: "bold",       // negrito
//     color: "#36736aff",         // cor principal (vermelho claro)
//     textShadowColor: "#000",  // cor da sombra
//     textShadowOffset: { width: 2, height: 2 }, // deslocamento da sombra
//     textShadowRadius: 4,      // borrão da sombra
//     textAlign: "center",      // centralizado
//     marginBottom: 20,
//     },
//   row: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 20,
//   },

//   label: {
//     fontSize: 20,
//     fontWeight: "600",            // negrito leve
//     color: "#495057",             // cor tipo Bootstrap escura
//     textShadowColor: "#aaa",      // sombra leve
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 2,
//     width: 80,
//   },
//   input: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: "#ced4da",
//     borderRadius: 8,
//     padding: 15,
//     backgroundColor: "#fff",
//     fontSize: 16,
//     color: "#212529",              // cor do texto digitado
//     shadowColor: "#000",           // sombra leve no input
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 2,                  // sombra no Android
//   },

//   botao: {
//     marginTop: 30,
//     backgroundColor: "#1a7376ff",       // azul tipo Bootstrap
//     paddingVertical: 14,               // altura do botão
//     paddingHorizontal: 50,             // largura do botão
//     borderRadius: 10,                  // cantos arredondados
//     shadowColor: "#000",               // cor da sombra
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 4.65,
//     elevation: 8,                      // sombra no Android
//     alignItems: "center",              // centraliza o texto
//   },
//   botaoTexto: {
//     color: "#fff",                     // texto branco
//     fontSize: 18,
//     fontWeight: "700",
//     textShadowColor: "#000",           // sombra leve no texto
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 2,
//   },

// });

