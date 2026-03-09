import React from 'react'
import { Text } from 'react-native'
import styles from '../styles/styles'

function Header({title}: {title: string}) {
	return (
		<Text style={styles.title}>{title}</Text>
	)
}

export default Header
