require("dotenv").config();

const {
    Client,
    GatewayIntentBits,
    ChannelType,
    PermissionsBitField,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    Events
} = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const STAFF_ROLE_ID = "1512832111340683383";

client.once("ready", () => {
    console.log(`${client.user.tag} is online!`);
});

client.on(Events.MessageCreate, async (message) => {
    if (message.author.bot) return;

    if (message.content === "!panel") {
        const embed = new EmbedBuilder()
            .setTitle("🎫 Ticket System")
            .setDescription(
                "**Choose a ticket type below**\n\n" +
                "🎧 **Support** - Need help?\n" +
                "🛒 **Purchase** - Want to buy something?"
            )
            .setColor("Blue");

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("support_ticket")
                .setLabel("Support")
                .setEmoji("🎧")
                .setStyle(ButtonStyle.Primary),

            new ButtonBuilder()
                .setCustomId("purchase_ticket")
                .setLabel("Purchase")
                .setEmoji("🛒")
                .setStyle(ButtonStyle.Success)
        );

        await message.channel.send({
            embeds: [embed],
            components: [row]
        });
    }
});

client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isButton()) return;

    // Create Support Ticket
    if (interaction.customId === "support_ticket") {
        const channel = await interaction.guild.channels.create({
            name: `support-${interaction.user.username}`,
            type: ChannelType.GuildText,
            permissionOverwrites: [
                {
                    id: interaction.guild.id,
                    deny: [PermissionsBitField.Flags.ViewChannel]
                },
                {
                    id: interaction.user.id,
                    allow: [
                        PermissionsBitField.Flags.ViewChannel,
                        PermissionsBitField.Flags.SendMessages,
                        PermissionsBitField.Flags.ReadMessageHistory
                    ]
                },
                {
                    id: STAFF_ROLE_ID,
                    allow: [
                        PermissionsBitField.Flags.ViewChannel,
                        PermissionsBitField.Flags.SendMessages,
                        PermissionsBitField.Flags.ReadMessageHistory
                    ]
                }
            ]
        });

        const closeButton = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("close_ticket")
                .setLabel("Close Ticket")
                .setStyle(ButtonStyle.Danger)
        );

        const embed = new EmbedBuilder()
            .setTitle("🎧 Support Ticket")
            .setDescription(
                `Welcome ${interaction.user}.\n\nPlease explain your issue and a staff member will assist you shortly.`
            )
            .setColor("Blue");

        await channel.send({
            content: `<@&${STAFF_ROLE_ID}>`,
            embeds: [embed],
            components: [closeButton]
        });

        await interaction.reply({
            content: `✅ Your support ticket has been created: ${channel}`,
            ephemeral: true
        });
    }

    // Create Purchase Ticket
    if (interaction.customId === "purchase_ticket") {
        const channel = await interaction.guild.channels.create({
            name: `purchase-${interaction.user.username}`,
            type: ChannelType.GuildText,
            permissionOverwrites: [
                {
                    id: interaction.guild.id,
                    deny: [PermissionsBitField.Flags.ViewChannel]
                },
                {
                    id: interaction.user.id,
                    allow: [
                        PermissionsBitField.Flags.ViewChannel,
                        PermissionsBitField.Flags.SendMessages,
                        PermissionsBitField.Flags.ReadMessageHistory
                    ]
                },
                {
                    id: STAFF_ROLE_ID,
                    allow: [
                        PermissionsBitField.Flags.ViewChannel,
                        PermissionsBitField.Flags.SendMessages,
                        PermissionsBitField.Flags.ReadMessageHistory
                    ]
                }
            ]
        });

        const closeButton = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("close_ticket")
                .setLabel("Close Ticket")
                .setStyle(ButtonStyle.Danger)
        );

        const embed = new EmbedBuilder()
            .setTitle("🛒 Purchase Ticket")
            .setDescription(
                `Welcome ${interaction.user}.\n\nTell us what you're interested in purchasing and a staff member will assist you.`
            )
            .setColor("Green");

        await channel.send({
            content: `<@&${STAFF_ROLE_ID}>`,
            embeds: [embed],
            components: [closeButton]
        });

        await interaction.reply({
            content: `✅ Your purchase ticket has been created: ${channel}`,
            ephemeral: true
        });
    }

    // Close Ticket
    if (interaction.customId === "close_ticket") {
        await interaction.reply({
            content: "🔒 Closing ticket in 5 seconds..."
        });

        setTimeout(async () => {
            await interaction.channel.delete().catch(() => {});
        }, 5000);
    }
});

client.login(process.env.TOKEN);
