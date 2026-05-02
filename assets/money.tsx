import RowItem from "@/src/components/RowItem";
import Screen from "@/src/components/Screen";
import { router } from "expo-router";

export default function Money() {
  return (
    <Screen>
      <RowItem
        title="Bank transfer"
        onPress={() => router.push("/transfer/bank")}
      />
      <RowItem
        title="Self transfer"
        onPress={() => router.push("/transfer/self")}
      />
    </Screen>
  );
}
