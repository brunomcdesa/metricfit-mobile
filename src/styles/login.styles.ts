import { StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white, 
    },
    innerContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 50,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
        marginTop: 10,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textLight,
    },
    inputWrapper: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        color: Colors.healthGreen,
        fontWeight: '600',
        marginBottom: 5,
    },
    input: {
        height: 50,
        color: Colors.text,
        backgroundColor: Colors.gray,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: Colors.text,
        fontSize: 16,
    },
    button: {
        backgroundColor: Colors.healthGreen,
        height: 55,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        shadowColor: Colors.healthGreen,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 3,
    },
    buttonText: {
        color: Colors.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    forgotPassword: {
        marginTop: 15,
        alignItems: 'center',
    },
    forgotPasswordText: {
        color: Colors.textLight,
        fontSize: 14,
    },
});