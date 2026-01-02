import { weatherOptions } from '@/const'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { useState } from 'react'
import { Button, Text, TextInput, View } from 'react-native'

interface IProps {
	temp: number
	name: string
	condition: string
	setWeather: (query: string) => Promise<void>
}

export default function Weather(props: IProps) {
	const [query, setQuery] = useState<string>('')
	const { temp, name, condition, setWeather } = props
	const value = weatherOptions[condition]

	return (
		<LinearGradient
			colors={value.gradient}
			style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
		>
			<View style={{ flex: 4, justifyContent: 'center', alignItems: 'center' }}>
				<MaterialCommunityIcons
					size={96}
					color={'white'}
					name={value.iconName}
				/>
				<View style={{ flexDirection: 'row' }}>
					<Text style={{ fontSize: 48, fontWeight: 600, color: '#fff' }}>
						{temp}°C | {name}
					</Text>
				</View>
			</View>
			<View style={{ flex: 1, width: '70%', paddingTop: 60 }}>
				<Text style={{ color: '#fff', fontSize: 32 }}>{value.title}</Text>
				<Text
					style={{ color: '#fff', fontWeight: 600, marginTop: 5, fontSize: 20 }}
				>
					{value.description}
				</Text>
			</View>
			<View
				style={{
					width: '80%',
					backgroundColor: '#fff',
					marginBottom: 100,
					flexDirection: 'row',
					justifyContent: 'space-between',
					padding: 10,
					position: 'relative',
					alignItems: 'center',
					borderRadius: 10,
					overflow: 'hidden'
				}}
			>
				<TextInput
					placeholder="City..."
					style={{ width: '60%' }}
					value={query}
					onChangeText={text => setQuery(text)}
				/>
				<Button
					title="Search..."
					onPress={() => setWeather(query)}
				/>
			</View>
		</LinearGradient>
	)
}
