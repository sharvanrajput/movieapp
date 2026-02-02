import { icons } from '@/constants/icons'
import { Image, Text, TextInput, View } from 'react-native'

interface props {
  placeholder: string,
  onPress: () => void,
  value?: string,
  onChangeText?: (text: string) => void

}

const SearchBar = ({ onPress, placeholder, value, onChangeText }: props) => {



  return (
    <View className='flex-row items-center bg-dark-200 rounded-full px-5 py-2'>
      <Image source={icons.search} className='size-5' resizeMode='contain' tintColor={"#ab8bff"} />
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor={"#a8b5db"}
        className='flex-1  text-white ml-2'

      />
    </View>
  )
}

export default SearchBar