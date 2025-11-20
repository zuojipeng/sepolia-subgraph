import { TransferWithData } from "../generated/schema";
import { TransferWithData as TransferWithDataEvent } from "../generated/ZeroTransfer/ZeroTransfer";

export function handleTransferWithData(event: TransferWithDataEvent): void {
  // 1. 生成唯一ID
  const entityId = event.transaction.hash
    .concatI32(event.logIndex.toI32())
    .toHexString();

  // 2. 创建实体
  const transferEntity = new TransferWithData(entityId);

  // 3. 赋值所有字段（严格对应事件参数）
  transferEntity.from = event.params.from;
  transferEntity.to = event.params.to;
  transferEntity.encryptedData = event.params.encryptedData.toHexString();
  transferEntity.timestamp = event.params.timestamp;
  transferEntity.txHash = event.transaction.hash;

  // 4. 保存
  transferEntity.save();
}