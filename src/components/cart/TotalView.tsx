import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { vs, s } from 'react-native-size-matters'
import AppText from '../texts/AppText'
import { AppColors } from '../../styles/colors'
import { SHIPPING_FEE, TAXES } from '../../constants/Constants'

interface ITotalViewProps {
    itemPrice: number,
    orderTotal: number
}

const TotalView: React.FC<ITotalViewProps> = ({itemPrice, orderTotal}) => {
  return (
    <View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>Items Price</AppText>
        <AppText style={styles.textPrice}>$ {itemPrice}</AppText>
      </View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>Taxes</AppText>
        <AppText style={styles.textPrice}>$ {TAXES}</AppText>
      </View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>Shipping Fee</AppText>
        <AppText style={styles.textPrice}>$ {SHIPPING_FEE}</AppText>
      </View>

      <View style={styles.separator}/>

      <View style={styles.row}>
        <AppText style={styles.textTitle}>Order Total:</AppText>
        <AppText style={styles.textPrice}>$ {orderTotal}</AppText>
      </View>
    </View>
  )
}

export default TotalView

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: vs(10)
    },
    textTitle: {
        fontSize: s(14),
        flex: 1
    },
    textPrice: {
        fontSize: s(14),
        color: AppColors.primary
    },
    separator: {
        height: s(1),
        width: '100%',
        backgroundColor: AppColors.blueGray,
        marginVertical: vs(5)
    }
})