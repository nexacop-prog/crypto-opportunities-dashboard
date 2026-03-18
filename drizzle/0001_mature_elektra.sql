CREATE TABLE `opportunities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`type` enum('airdrop','testnet','bounty') NOT NULL,
	`description` text,
	`status` enum('active','potential','past') NOT NULL DEFAULT 'active',
	`riskLevel` enum('low','medium','high') NOT NULL,
	`rewardAmount` varchar(255),
	`rewardType` varchar(100),
	`sourceUrl` varchar(512),
	`sourceTitle` varchar(255),
	`participationInstructions` text,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `opportunities_id` PRIMARY KEY(`id`)
);
