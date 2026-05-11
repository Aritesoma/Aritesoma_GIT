import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";

const buttons = [
  ["C", "+/-", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

export default function Index() {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes(".")) setDisplay(display + ".");
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case "+": return a + b;
      case "−": return a - b;
      case "×": return a * b;
      case "÷": return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleOperator = (op: string) => {
    const current = parseFloat(display);
    if (prev !== null && !waitingForOperand) {
      const result = calculate(prev, current, operator!);
      setDisplay(String(result));
      setPrev(result);
    } else {
      setPrev(current);
    }
    setOperator(op);
    setWaitingForOperand(true);
  };

  const handleEquals = () => {
    if (operator && prev !== null) {
      const result = calculate(prev, parseFloat(display), operator);
      const formatted = parseFloat(result.toFixed(10));
      setDisplay(String(formatted));
      setPrev(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  };

  const handleSpecial = (key: string) => {
    if (key === "C") {
      setDisplay("0");
      setPrev(null);
      setOperator(null);
      setWaitingForOperand(false);
    } else if (key === "+/-") {
      setDisplay(String(parseFloat(display) * -1));
    } else if (key === "%") {
      setDisplay(String(parseFloat(display) / 100));
    }
  };

  const handlePress = (key: string) => {
    if (!isNaN(Number(key))) return handleNumber(key);
    if (key === ".") return handleDecimal();
    if (key === "=") return handleEquals();
    if (["+", "−", "×", "÷"].includes(key)) return handleOperator(key);
    handleSpecial(key);
  };

  const isOperator = (key: string) => ["+", "−", "×", "÷"].includes(key);
  const isTopRow = (key: string) => ["C", "+/-", "%"].includes(key);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <View style={styles.display}>
          <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
            {display}
          </Text>
        </View>

        <View style={styles.buttons}>
          {buttons.map((row, ri) => (
            <View key={ri} style={styles.row}>
              {row.map((key) => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.btn,
                    key === "0" && styles.btnWide,
                    isTopRow(key) && styles.btnGray,
                    (isOperator(key) || key === "=") && styles.btnOrange,
                    operator === key && styles.btnOrangeActive,
                  ]}
                  onPress={() => handlePress(key)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.btnText, isTopRow(key) && styles.btnTextDark]}>
                    {key}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const BTN_SIZE = 80;
const BTN_GAP = 12;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#1c1c1e",
  },
  container: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  display: {
    paddingVertical: 20,
    alignItems: "flex-end",
    paddingHorizontal: 8,
  },
  displayText: {
    color: "#ffffff",
    fontSize: 72,
    fontWeight: "200",
    letterSpacing: -2,
  },
  buttons: {
    gap: BTN_GAP,
  },
  row: {
    flexDirection: "row",
    gap: BTN_GAP,
    justifyContent: "flex-end",
  },
  btn: {
    width: BTN_SIZE,
    height: BTN_SIZE,
    borderRadius: BTN_SIZE / 2,
    backgroundColor: "#333335",
    alignItems: "center",
    justifyContent: "center",
  },
  btnWide: {
    width: BTN_SIZE * 2 + BTN_GAP,
    paddingLeft: 28,
    alignItems: "flex-start",
  },
  btnGray: {
    backgroundColor: "#a5a5a5",
  },
  btnOrange: {
    backgroundColor: "#ff9f0a",
  },
  btnOrangeActive: {
    backgroundColor: "#ffffff",
  },
  btnText: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "400",
  },
  btnTextDark: {
    color: "#1c1c1e",
  },
});
