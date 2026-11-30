import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import {
  commonStyles,
  sharedPaddingHorizontal,
} from "../../styles/sharedStyles";
import AppText from "../texts/AppText";
import { AppColors } from "../../styles/colors";
import { AppFonts } from "../../styles/fonts";

interface OrderItemProps {
    totalPrice: string,
    totalAmount: string,
    date: string
}

const OrderItem: React.FC<OrderItemProps> = ({totalPrice, totalAmount, date}) => {
  return (
    <View style={styles.container}>
      <View style={styles.orderItemContainer}>

        <AppText style={styles.orderTitle}>ORDER DETAILS:</AppText>
        <View style={styles.detailsContainer}>
          <AppText style={styles.orderLeftText}>TotalPrice: {totalPrice}</AppText>
          <AppText style={styles.orderRightText}>{totalAmount}</AppText>
        </View>
        <View style={styles.detailsContainer}>
          <AppText style={styles.orderLeftText}>Date: {date}</AppText>
          <AppText style={styles.orderRightText}>{date}</AppText>
        </View>
      </View>
    </View>
  );
};

export default OrderItem;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: sharedPaddingHorizontal,
  },
  orderItemContainer: {
    backgroundColor: AppColors.white,
    height: vs(80),
    borderRadius: s(10),
    marginTop: vs(10),
    padding: s(10),
    ...commonStyles.shadow,
  },
  orderTitle: {
    fontSize: s(12),
    fontFamily: AppFonts.Medium,
    borderBottomWidth: 1,
  },
  detailsContainer: {
    marginTop: vs(10),
    flexDirection: "row",
  },
  orderLeftText: {
    fontSize: s(12),
    fontFamily: AppFonts.Medium,
    color: AppColors.primary
  },
  orderRightText: {
    fontSize: s(12),
    fontFamily: AppFonts.Medium,
    color: AppColors.redColor,
    marginLeft: s(150)
  }
});
