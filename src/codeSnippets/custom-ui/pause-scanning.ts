import { BarcodeCustomUIComponent } from 'capacitor-plugin-scanbot-barcode-scanner-sdk';

function attachScannerThatPausesAfterResult(element: HTMLElement) {
  const barcodeCustomUIComponent = new BarcodeCustomUIComponent();

  barcodeCustomUIComponent.attachScannerOnElement(element, false, {
    onBarcodeScannerResult: async () => {
      await barcodeCustomUIComponent.configuration.setGeneralConfiguration({
        scanningEnabled: false,
      });
    },
  });

  return barcodeCustomUIComponent;
}

async function resumeScanning(barcodeCustomUIComponent: BarcodeCustomUIComponent) {
  await barcodeCustomUIComponent.configuration.setGeneralConfiguration({ scanningEnabled: true });
}
