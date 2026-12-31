import { TransferCase } from '@/types/transfer';

export function generateForm29(c: TransferCase): string {
  const date = new Date(c.createdAt).toLocaleDateString();
  return [
    '========================================',
    '               FORM 29',
    '  NOTICE OF TRANSFER OF OWNERSHIP OF A',
    '            MOTOR VEHICLE',
    '       [See Rule 55(1) of CMV Rules]',
    '========================================',
    `Application ID : ${c.applicationId}`,
    `Date           : ${date}`,
    `RTO Office     : ${c.rtoOffice}`,
    '',
    `I, ${c.sellerName} (Seller), hereby give notice that`,
    `the vehicle bearing Registration No. ${c.vehicleRc}`,
    `has been transferred to:`,
    `  Buyer Name   : ${c.buyerName}`,
    `  Transfer Type: ${c.transferType.replace('_', ' ').toUpperCase()}`,
    '',
    'Seller Signature: ______________________',
    'Note: Verify current state/RTO requirements. Final',
    'ownership transfer approval is made by the competent RTO.',
    '========================================',
  ].join('\n');
}

export function generateForm30(c: TransferCase): string {
  const date = new Date(c.createdAt).toLocaleDateString();
  return [
    '========================================',
    '               FORM 30',
    'APPLICATION FOR INTIMATION AND TRANSFER',
    '      OF OWNERSHIP OF A MOTOR VEHICLE',
    '       [See Rule 55(2) & (3) of CMV Rules]',
    '========================================',
    `Application ID : ${c.applicationId}`,
    `Date           : ${date}`,
    `To, The Registering Authority: ${c.rtoOffice}`,
    '',
    'PART I - FOR THE USE OF THE TRANSFEROR (SELLER)',
    `  Name         : ${c.sellerName}`,
    `  Vehicle RC   : ${c.vehicleRc}`,
    '',
    'PART II - FOR THE USE OF THE TRANSFEREE (BUYER)',
    `  Name         : ${c.buyerName}`,
    `  Transfer Type: ${c.transferType.replace('_', ' ').toUpperCase()}`,
    '',
    'Seller Sign: __________  Buyer Sign: __________',
    '========================================',
  ].join('\n');
}

export function generateApplicationPacket(c: TransferCase): string {
  return [
    `USEDCRAFT TRACK — APPLICATION PACKET (${c.applicationId})`,
    `Status: ${c.status.toUpperCase()} | RTO: ${c.rtoOffice}`,
    '',
    generateForm29(c),
    '',
    generateForm30(c),
  ].join('\n');
}
