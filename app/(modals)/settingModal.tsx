import BackButton from '@/components/BackButton'
import Header from '@/components/Header'
import ModalWrapper from '@/components/ModalWrapper'
import Typo from '@/components/Typo'
import { colors, radius, spacingX, spacingY } from '@/constants/theme'
import { accountOptionType } from '@/types'
import { verticalScale } from '@/utils/styling'
import { useRouter } from 'expo-router'
import * as Icons from 'phosphor-react-native'
import React from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'

const settingModal = () => {
    const router = useRouter()

    const accountOption: accountOptionType[] = [
        {
          title: "Themes",
          icon: <Icons.SunDimIcon size={26} color={colors.white} weight="fill" />,
          routeName: "/(modals)/settings/theme",
          bgColor: "#6366f1",
        },
      ];

      const handlePress = async (item: accountOptionType) => {
    
        if (item.routeName) router.push(item.routeName);
      };

  return (
    <ModalWrapper>
        <View style={styles.container}>
      <Header title='Settings' leftIcon={<BackButton/>} />

      <View style={styles.accountOptions}>
          {accountOption.map((item, index) => {
            return (
              <Animated.View
                key={index.toString()}
                entering={FadeInDown.delay(index * 50)
                  .springify()
                  .damping(14)}
                style={styles.listItem}
              >
                <TouchableOpacity
                  style={styles.flexRow}
                  onPress={() => handlePress(item)}
                >
                  {/* icon */}
                  <View
                    style={[
                      styles.listIcon,
                      { backgroundColor: item?.bgColor },
                    ]}
                  >
                    {item.icon && item.icon}
                  </View>
                  <Typo size={16} style={{ flex: 1 }} fontWeight={"500"}>
                    {item.title}
                  </Typo>
                  <Icons.CaretRightIcon
                    size={verticalScale(20)}
                    weight="bold"
                    color={colors.black}
                  />
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>
        </View>
    </ModalWrapper>
  )
}

export default settingModal

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: spacingX._20,
      },
      listIcon: {
        height: verticalScale(44),
        width: verticalScale(44),
        backgroundColor: colors.neutral500,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radius._15,
        borderCurve: "continuous",
      },
      listItem: {
        marginBottom: verticalScale(12),
        padding: verticalScale(10),
        backgroundColor: colors.white,
        borderRadius: radius._10,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      accountOptions: {
        marginTop: spacingY._35,
      },
      flexRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacingX._10,
      },
})