import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { ActivityIndicator, Text } from 'react-native'

export default function Loading() {
	return (
		<LinearGradient
			style={{
				flex: 1,
				alignItems: 'center',
				justifyContent: 'center'
			}}
			colors={['#3dc6f8', '#216bea']}
		>
			<ActivityIndicator size={'large'} />
			<Text>Loading</Text>
		</LinearGradient>
	)
}
