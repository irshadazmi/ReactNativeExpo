import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
		container: {
				flex: 1,
				backgroundColor: '#fff',
				alignItems: 'center',
				justifyContent: 'center',
		},
		title: {
				fontSize: 20,
				fontWeight: 'bold',
		},
		welcome: {
				fontSize: 16,
				color: 'gray',
		},
		separator: {
				marginVertical: 30,
				height: 1,
				width: '80%',
		},
		textInput: {
				borderWidth: 1,
				borderColor: 'gray',
				borderRadius: 5,
				padding: 10,
				marginVertical: 10,
		}
});

export default styles
