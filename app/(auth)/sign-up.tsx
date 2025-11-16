import { router } from 'expo-router'
import React from 'react'
import { Button, Text, View } from 'react-native'


const signUp = () => {
  return (
    <View>
      <Text>sign-Up</Text>
      <Button title="Sign Up" onPress={()=> router.push("/sign-up")}/>
    </View>
  )
}

export default signUp