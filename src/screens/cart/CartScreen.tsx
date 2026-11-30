import { FlatList, StyleSheet, View } from "react-native";
import AppSafeView from "../../components/views/AppSafeView";
import HomeHeader from "../../components/headers/HomeHeader";
import CartItem from "../../components/cart/CartItem";
import TotalView from "../../components/cart/TotalView";
import { products } from "../../data/products";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import AppButton from "../../components/buttons/AppButton";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import {
  addItemToCart,
  removeItemFromCart,
  removeProductFromCart,
} from "../../store/reducers/cartSlice";
import { SHIPPING_FEE, TAXES } from "../../constants/Constants";
import EmptyCart from "./EmptyCart";

const CartScreen = () => {
  const Navigation = useNavigation();
  const { items } = useSelector((state: RootState) => state.cartSlice);
  const dispatch = useDispatch();
  const totalProductsPriceSum = items.reduce((acc, item) => acc + item.sum, 0);
  const orderTotal = totalProductsPriceSum + SHIPPING_FEE + TAXES;

  return (
    <AppSafeView>
      <HomeHeader />

      {items.length > 0 ? (
        <View style={{ paddingHorizontal: sharedPaddingHorizontal, flex: 1 }}>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <CartItem
                {...item}
                price={item.sum}
                onReducePress={() => dispatch(removeItemFromCart(item))}
                onDeletePress={() => dispatch(removeProductFromCart(item))}
                onIncreasePress={() => dispatch(addItemToCart(item))}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
          <TotalView
            itemPrice={totalProductsPriceSum}
            orderTotal={orderTotal}
          />
          <AppButton
            title="Continue"
            style={{ width: "80%" }}
            onPress={() => Navigation.navigate("Checkout")}
          />
        </View>
      ) : (
        <EmptyCart />
      )}
    </AppSafeView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: sharedPaddingHorizontal,
  },
  listContent: {
    paddingBottom: 16,
  },
});
