import BackButton from '@/components/BackButton'
import Header from '@/components/Header'
import ScreenWrapper from '@/components/ScreenWrapper'
import React from 'react'
import { StyleSheet } from 'react-native'

const spaceModal = () => {
  return (
    <ScreenWrapper>
      <Header title='Space' leftIcon={<BackButton/>}/>
    </ScreenWrapper>
  )
}

export default spaceModal

const styles = StyleSheet.create({})