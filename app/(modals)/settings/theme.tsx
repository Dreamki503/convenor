import BackButton from '@/components/BackButton'
import Header from '@/components/Header'
import ScreenWrapper from '@/components/ScreenWrapper'
import Typo from '@/components/Typo'
import { colors, radius, spacingX, spacingY } from '@/constants/theme'
import { ThemeContext } from '@/contexts/themeContext'
import { verticalScale } from '@/utils/styling'
import * as Icons from 'phosphor-react-native'
import React, { useContext } from 'react'
import { StyleSheet, Switch, TouchableOpacity, View } from 'react-native'

type SettingsButtonProps = {
    title: string;
    icon: string;
    onPress: () => void;
    isActive: boolean;
}

const ThemeScreen = () => {
    const { currentTheme, toggleTheme, useSystemTheme, isSystemTheme } = useContext(ThemeContext);

    const getIconComponent = (iconName: string) => {
        switch (iconName) {
            case 'lightbulb':
                return <Icons.LightbulbIcon size={20} color={currentTheme==='dark'? colors.white: colors.black} weight='fill' />;
            case 'moon':
                return <Icons.MoonIcon size={20} color={currentTheme==='dark'? colors.white: colors.black} weight='fill' />;
            case 'system':
                return <Icons.DeviceMobileIcon size={20} color={currentTheme==='dark'? colors.white: colors.black} weight='fill' />
            default:
                return <Icons.LightbulbIcon size={20} color={currentTheme==='dark'? colors.white: colors.black} weight='fill' />;
        }
    };

    const SettingsButton = ({title, icon, onPress, isActive}: SettingsButtonProps) => {
        return(
            <TouchableOpacity style={[styles.settingButton, {backgroundColor: currentTheme === 'dark' ? colors.neutral700 : colors.white}]} onPress={onPress}>
                <View style={styles.titleWrapper}>
                {getIconComponent(icon)}
                <Typo fontWeight={"500"}>{title}</Typo>
                </View>
                {isActive ? (
                    <Icons.CheckCircleIcon size={24} color={colors.primary} weight='fill'/>
                ) : (
                    <Icons.CircleIconIcon size={24} color={currentTheme==='dark'? colors.white: colors.black}/>
                )}
            </TouchableOpacity>
        )
    }

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Header title='Theme' leftIcon={<BackButton/>}/>
        <Typo style={styles.title} fontWeight={"500"}>Theme Switch</Typo>
        <TouchableOpacity style={[styles.button, {backgroundColor: currentTheme === 'dark' ? colors.neutral700 : colors.white}]} onPress={()=> {}}>
            <Typo>Dark Mode</Typo>
            <Switch value={currentTheme === "dark"}
          onValueChange={() =>
            toggleTheme(currentTheme === "light" ? "dark" : "light")
          }/>
        </TouchableOpacity>

        <Typo style={styles.title} fontWeight={"500"}>Theme Settings</Typo>
        <View style={{marginTop: spacingY._10}}>
        <SettingsButton 
            title="Light" 
            icon="lightbulb" 
            onPress={() => toggleTheme('light')} 
            isActive={!isSystemTheme && currentTheme === "light"}
        />
        <SettingsButton 
            title="Dark" 
            icon="moon" 
            onPress={() => toggleTheme('dark')} 
            isActive={!isSystemTheme && currentTheme === "dark"}
        />
        <SettingsButton 
            title="System" 
            icon="system" 
            onPress={() => useSystemTheme()} 
            isActive={isSystemTheme}
        />
        </View>
      </View>
    </ScreenWrapper>
  )
}

export default ThemeScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: spacingX._20
    },
    title: {
        marginTop: spacingY._25
    },
    button: {
        marginTop: spacingY._10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: radius._12,
        padding: verticalScale(10),
        marginBottom: spacingY._20,
        shadowColor: colors.black,
        elevation: 4
    },
    settingButton: {
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: verticalScale(15),
        borderRadius: radius._10,
        marginBottom: spacingY._7,
        elevation: 4
    },
    titleWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: verticalScale(10)
    }
})