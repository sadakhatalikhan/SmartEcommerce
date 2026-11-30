import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import OrderItem from '../../components/orders/OrderItem'
import { orderData } from '../../data/orderData'

const OrderScreen = () => {
  return (
    <View>
         <FlatList 
            data={orderData}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({item}) => (
                <OrderItem  totalPrice={item.totalPrice} totalAmount={item.totalAmount} date={item.date} />
            )}
        />
    </View>
  )
}

export default OrderScreen

const styles = StyleSheet.create({})