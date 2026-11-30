import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppSafeView from '../views/AppSafeView'
import { commonStyles, sharedPaddingHorizontal } from '../../styles/sharedStyles'
import { s, vs } from 'react-native-size-matters'
import { AppColors } from '../../styles/colors'
import AppTextInput from '../inputs/AppTextInput'
import AppButton from '../buttons/AppButton'
import { IS_ANDROID, IS_IOS } from '../../constants/Constants'

const Checkout = () => {
  return (
    <AppSafeView>
      <View style={{paddingHorizontal: sharedPaddingHorizontal}}>
        <View style={styles.inputsContainer}>
            <AppTextInput placeholder='Full name'/>
            <AppTextInput placeholder='Phone Number'/>
            <AppTextInput placeholder='Detailed Address'/>
        </View> 
      </View>

      <View style={styles.bottomButtonContainer}>
        <AppButton title="Confirm"/>
      </View>
    </AppSafeView>
  )
}

export default Checkout

const styles = StyleSheet.create({
    inputsContainer: {
        ...commonStyles.shadow,
        padding: s(8),
        borderRadius: s(8),
        backgroundColor: AppColors.white,
        marginTop: IS_IOS ? vs(15) : undefined,
        paddingTop: vs(15)
    },
    bottomButtonContainer: {
        paddingHorizontal: sharedPaddingHorizontal,
        position: "absolute",
        width: '100%',
        bottom: IS_ANDROID ? vs(15) : 0,
        borderTopWidth: 1,
        borderColor: AppColors.lightGray,
        paddingTop: vs(8),
    }
})