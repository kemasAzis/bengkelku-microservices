-- CreateTable
CREATE TABLE `JadwalSlot` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tanggal` VARCHAR(191) NOT NULL,
    `jamMulai` VARCHAR(191) NOT NULL,
    `kuotaTersedia` INTEGER NOT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'TERSEDIA',

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
