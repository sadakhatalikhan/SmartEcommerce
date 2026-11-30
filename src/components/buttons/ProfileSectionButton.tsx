import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { AppColors } from '../../styles/colors'
import { vs, s } from 'react-native-size-matters'
import AppText from '../texts/AppText'
import { AppFonts } from '../../styles/fonts'
import { MaterialIcons } from '@expo/vector-icons'

interface ProfileScreenProps {
    onPress: () => void,
    title: string
}

const ProfileSectionButton: React.FC<ProfileScreenProps> = ({onPress, title}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.textContainer}>
        <AppText style={styles.textTitle}>{title}</AppText>
      </View>

      <View>
        <MaterialIcons name='arrow-forward-ios' size={s(14)} color={AppColors.medGray}/>
      </View>
    </TouchableOpacity>
  )
}

export default ProfileSectionButton

const styles = StyleSheet.create({
    container: {
        width: '100%',
        borderColor: AppColors.lightGray,
        paddingBottom: vs(10),
        marginTop: vs(14),
        flexDirection: "row",
        borderBottomWidth: 1
    },
    textTitle: {
        fontSize: s(16),
        fontFamily: AppFonts.Medium,
        color: AppColors.primary
    },
    textContainer: {
        flex: 5,
        justifyContent: "flex-start",
        alignItems: "flex-start",
        marginHorizontal: s(8)
    }
})