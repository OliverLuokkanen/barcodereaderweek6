import { useState, useCallback } from "react";
import { StyleSheet, Text, View, Button, SafeAreaView } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [barcode, setBarcode] = useState<string | null>(null);

  const handleBarCodeScanned = useCallback(({ data }: { data: string }) => {
    setScanned(true);
    setBarcode(data);
  }, []);

  if (!permission) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Käynnistetään...</Text>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.text}>Tarvitaan kameran käyttöoikeus</Text>
        <Button title="Anna lupa" onPress={requestPermission} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.cameraWrapper}>
        <CameraView
          style={styles.camera}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["ean13", "ean8"],
          }}
        />
      </View>

      <SafeAreaView style={styles.result}>
        <Text style={styles.label}>Barcode:</Text>
        <Text style={styles.value}>{barcode ?? "—"}</Text>
        {scanned && (
          <Button title="SCAN AGAIN" onPress={() => setScanned(false)} />
        )}
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  cameraWrapper: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  result: {
    padding: 16,
    paddingBottom: 32,
    backgroundColor: "#111",
  },
  label: {
    color: "#aaa",
    fontSize: 14,
    marginBottom: 4,
  },
  value: {
    color: "#fff",
    fontSize: 22,
    marginBottom: 12,
  },
  text: {
    marginBottom: 12,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});