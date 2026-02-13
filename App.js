import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
    return (
        <View style={styles.container}>
            <Image source={require('./assets/login.png')} style={styles.logo} />
            <Text style={styles.titulo}>Join Us!</Text>
            <View style={styles.dados}>
                <Text style={styles.label}>Your Name</Text>
                <View style={styles.inputBox}>
                    <Ionicons name="person-outline" size={20} color="#9CA3AF" />
                    <TextInput
                        placeholder="Enter your full name"
                        placeholderTextColor="#9CA3AF"
                        style={styles.input}
                    />
                </View>

                <Text style={styles.label}>E-mail</Text>
                <View style={styles.inputBox}>
                    <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
                    <TextInput
                        placeholder="hello@gmail.com"
                        placeholderTextColor="#9CA3AF"
                        style={styles.input}
                        keyboardType="email-address"
                    />
                </View>

                <Text style={styles.label}>Senha</Text>
                <View style={styles.inputBox}>
                    <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
                    <TextInput
                        placeholder="********"
                        placeholderTextColor="#9CA3AF"
                        secureTextEntry={true}
                        style={styles.input}
                    />
                    <Ionicons name="eye-outline" size={20} color="#9CA3AF" />
                </View>

                <View style={styles.esqueci}>
                    <Text style={styles.esqueciTexto}>Esqueci minha senha</Text>
                </View>

                <View style={styles.separador}>
                    <View style={styles.linha} />
                    <Text style={styles.ou}>Or</Text>
                    <View style={styles.linha} />
                </View>

                <View style={styles.social}>
                    <TouchableOpacity style={styles.socialBtn}>
                        <Ionicons name="logo-google" size={24} color="#2bb8c9" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialBtn}>
                        <Ionicons name="logo-apple" size={24} color="#2bb8c9" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialBtn}>
                        <Ionicons name="logo-facebook" size={24} color="#2bb8c9" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.botao}>
                    <Text style={styles.botaoTexto}>Create an account</Text>
                </TouchableOpacity>
            </View>
            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 30,
    },
    logo: {
        width: 150,
        height: 150,
        borderRadius: 150,
        marginTop: 10,
        marginBottom: 30,
    },
    titulo: {
        fontSize: 40,
        fontWeight: 'bold',
    },
    dados: {
        width: 370,
        marginTop: 20,
        paddingHorizontal: 10,
    },
    label: {
        fontSize: 14,
        color: '#111827',
        marginBottom: 6,
        marginLeft: 4,
    },
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingHorizontal: 14,
        height: 52,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
        color: '#111827',
    },
    esqueci: {
        alignItems: 'flex-end',
        marginBottom: 20,
    },
    esqueciTexto: {
        color: '#2bb8c9',
        fontWeight: '600',
        fontSize: 14,
    },
    botao: {
        backgroundColor: '#2bb8c9',
        height: 54,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 0,
        marginBottom: 0,
        shadowColor: '#2bb8c9',
        shadowOpacity: 0.3,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 6,
    },
    botaoTexto: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    separador: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 24,
    },
    linha: {
        flex: 1,
        height: 1,
        backgroundColor: '#D1D5DB',
    },
    ou: {
        marginHorizontal: 12,
        color: '#6B7280',
        fontSize: 14,
    },
    social: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 14,
        marginBottom: 24,
    },
    socialBtn: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
        alignItems: 'center',
        justifyContent: 'center',
    },
    footer: {
        textAlign: 'center',
        color: '#6B7280',
        fontSize: 14,
    },
    cadastrar: {
        color: '#2bb8c9',
        fontWeight: 'bold',
    },
});
