
import { observer } from "mobx-react-lite"
import React, { FC } from "react"
import { View, ViewStyle } from "react-native"

import { Text, Screen, Icon, TextField, Button } from "app/components"
import { Link } from "./(tabs)/settings"
import { spacing } from "app/theme"
import { useRouter } from "expo-router"
import { useStores } from "app/models"

const PersonalInfosScreen: FC = observer(function PersonalInfosScreen() {
    const router = useRouter()
    const { themeStore } = useStores()
    const themeColors = themeStore.colors
    return (
        <Screen preset="scroll" safeAreaEdges={["top", "bottom"]} contentContainerStyle={$container}>
            <View style={$headerContainer}>
                <View style={$headerBackContainer}>
                    <Icon icon="back" color={themeColors.text} onPress={() => router.back()} />
                    <Text text="Personal Infos" preset="heading" size="lg" />
                </View>
                <Icon icon="pencil" size={16} onPress={() => router.push("/EditPersonalInfos")} />
            </View>

            <View style={$generalContainer}>
                <Text text="General" preset="formLabel" />
                <View style={[$generalLinksContainer, { backgroundColor: themeColors.backgroundSecondary }]}>
                    <TextField
                        label="FullName"
                        value="EL Hadji Malick Seck"
                        readOnly
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: themeColors.backgroundSecondary,
                        }}
                    />
                    <TextField
                        label="Email"
                        value="elhadjimalick@gmail.com"
                        readOnly
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: themeColors.backgroundSecondary,
                        }}
                    />
                    <TextField
                        label="Bio"
                        value="Full Stack Developer | Open Source Enthusiast"
                        readOnly
                        multiline
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: themeColors.backgroundSecondary,
                        }}
                    />
                </View>
            </View>

            <View style={$generalContainer}>
                <Text text="Password" preset="formLabel" />
                <View style={[$link, { backgroundColor: themeColors.backgroundSecondary }]}>
                    <Link
                        icon="lockFilled"
                        title="Password"
                        handleClick={() => router.push("/EditPassword")}
                        length={1}
                        index={0}
                    />
                </View>
            </View>

            <View style={$generalContainer}>
                <Text text="Social Links" preset="formLabel" />
                <View style={[$generalLinksContainer, { backgroundColor: themeColors.backgroundSecondary }]}>
                    <TextField
                        label="Twitter/X"
                        readOnly
                        value="@takanome_dev"
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: themeColors.backgroundSecondary,
                        }}
                    />
                    <TextField
                        label="Linkedin"
                        value="@takanome-dev"
                        readOnly
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: themeColors.backgroundSecondary,
                        }}
                    />
                    <TextField
                        label="Facebook"
                        readOnly
                        value="@takanome-dev"
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: themeColors.backgroundSecondary,
                        }}
                    />
                    <TextField
                        label="Instagram"
                        readOnly
                        value="@takanome-dev"
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: themeColors.backgroundSecondary,
                        }}
                    />
                </View>
            </View>

            <Button
                style={$btn}
                textStyle={{ color: themeColors.background }}
                onPress={() => router.push("/EditPersonalInfos")}
            >
                Edit profile
            </Button>
        </Screen>
    )
},
)

export default PersonalInfosScreen

const $container: ViewStyle = {
    paddingHorizontal: spacing.md,
    gap: spacing.xl,
    paddingBottom: 70,
}

const $headerContainer: ViewStyle = {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
}

const $headerBackContainer: ViewStyle = {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
}

const $generalContainer: ViewStyle = {
    gap: spacing.md,
}

const $generalLinksContainer: ViewStyle = {
    borderRadius: spacing.xs,
    padding: spacing.md,
    gap: spacing.lg,
}

const $link: ViewStyle = {
    borderRadius: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
}

const $btn: ViewStyle = {
    borderWidth: 0,
    borderRadius: spacing.xs,
}
