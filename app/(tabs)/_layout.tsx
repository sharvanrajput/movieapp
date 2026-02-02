import { View, Text, ImageBackground, Image } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'

const TabIcon = ({ text, icon, focused }:any) => {
  if (focused) {
    return <ImageBackground source={images.highlight} className='min-h-14 w-full min-w-[100px] flex flex-row justify-center items-center mt-4  rounded-full overflow-hidden flex-1'>
      <Image source={icon} tintColor={"#151312"} className='size-5 me-2' />
      <Text className=' text-secondary text-sm   font-semibold'>{text}</Text>
    </ImageBackground>
  } else {
    return <View className='flex   h-14 w-[70px] mt-4  justify-center items-center rounded-full '>
      <Image source={icon} tintColor={"#a8b5db"} className='size-5 ' />
      {/* <Text className='text-sm'>{text}</Text> */}
    </View>
  }

}

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel:false,
        tabBarItemStyle:{
          width:'100%',
          height:'100%',
          // backgroundColor:"red",
          justifyContent:'center',
          alignItems:"center",
        },
        tabBarStyle:{
          backgroundColor:"#0f0d23",
          borderRadius:50,
          marginBottom:36,
          marginHorizontal:20,
          height:50,
          position:"absolute",
          overflow:"hidden",
          borderWidth:1,
          borderColor:"#0f0d23"
        }

      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: "",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabIcon text="Home" icon={icons.home} focused={focused} />
            </>
          )
        }}
      />
      <Tabs.Screen
        name='search'
        options={{
          title: "",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabIcon text="Search" icon={icons.search} focused={focused} />
            </>
          )
        }}
      />
      <Tabs.Screen
        name='saved'
        options={{
          title: "",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabIcon text="Saved" icon={icons.save} focused={focused} />
            </>
          )
        }}
      />
      <Tabs.Screen
        name='profile'
        options={{
          title: "",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              <TabIcon text="Profile" icon={icons.person} focused={focused} />
            </>
          )
        }}
      />
    </Tabs>
  )
}

export default _layout