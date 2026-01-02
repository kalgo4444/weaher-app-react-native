import Loading from '@/components/Loading'
import Weather from '@/components/Weather'
import { API_KEY } from '@/const'
import { IWeather } from '@/types'
import * as Location from 'expo-location'
import { useEffect, useState } from 'react'
import { Alert, Text } from 'react-native'

export default function Index() {
	const [location, setLocation] = useState<IWeather | null>(null)
	const [isLoading, setIsLoading] = useState<boolean>(false)
	const [errorMsg, setErrorMsg] = useState<string | null>(null)

	const getWeather = async ({
		latitude,
		longitude
	}: {
		latitude: number
		longitude: number
	}) => {
		try {
			const res = await fetch(
				`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
			)
			const data = await res.json()
			setLocation(data)
		} catch (error) {}
	}

	const setWeather = async (query: string) => {
		try {
			setIsLoading(true)
			const res = await fetch(
				`https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric`
			)
			const data = await res.json()
			setLocation(data)
			setIsLoading(false)
		} catch (error) {
			Alert.alert('Not Found')
		}
	}

	const getLocation = async () => {
		try {
			setIsLoading(true)
			let { status } = await Location.requestForegroundPermissionsAsync()
			if (status !== 'granted') {
				setErrorMsg('Permission to access location was denied')
				return
			}
			let {
				coords: { latitude, longitude }
			} = await Location.getCurrentPositionAsync({
				accuracy: Location.Accuracy.High
			})
			getWeather({ latitude, longitude })
			setIsLoading(false)
		} catch (err) {
			Alert.alert('Permission to access location was denied')
		}
	}

	useEffect(() => {
		getLocation()
	}, [])

	if (errorMsg) return <Text>Error: {errorMsg}</Text>

	if (isLoading) return <Loading />

	return (
		<>
			{location ? (
				<Weather
					setWeather={setWeather}
					temp={Math.round(location?.main.temp)}
					name={location?.name}
					condition={location?.weather[0].main}
				/>
			) : (
				<Loading />
			)}
		</>
	)
}
