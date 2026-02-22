
import { observer } from "mobx-react-lite"
import React, { FC } from "react"
import { View, ViewStyle } from "react-native"

import { Button, Icon, Screen, Text, TextField } from "app/components"
import { useRouter } from "expo-router"
import { colors, spacing } from "app/theme"

const EditPersonalInfosScreen: FC = observer(function EditPersonalInfosScreen() {
    const router = useRouter()
    const [infos, setInfos] = React.useState({
        fullName: "El Hadji Malick Seck",
        email: "cntbabul@gmail.com",
        bio: "Full Stack Dev",
        twitter: "@cntbabul",
        linkedin: "@cntbabul",
        instagram: "@babul_mi1ah",
        facebook: "@cntbabul",
    })

    return (
        <Screen preset="scroll" safeAreaEdges={["top", "bottom"]} contentContainerStyle={$container}>
            <View style={$headerContainer}>
                <Icon icon="back" color={colors.text} onPress={() => router.back()} />
                <Text text="Edit personal infos" preset="heading" size="lg" />
            </View>

            <View style={$generalContainer}>
                <Text text="General" preset="formLabel" />
                <View style={$generalLinksContainer}>
                    <TextField
                        label="FullName"
                        value={infos.fullName}
                        onChangeText={(text: string) => setInfos({ ...infos, ["fullName"]: text })}
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: colors.palette.neutral100,
                        }}
                    />
                    <TextField
                        label="Email"
                        keyboardType="email-address"
                        value={infos.email}
                        onChangeText={(text: string) => setInfos({ ...infos, ["email"]: text })}
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: colors.palette.neutral100,
                        }}
                    />
                    <TextField
                        label="Bio"
                        value={infos.bio}
                        onChangeText={(text: string) => setInfos({ ...infos, ["bio"]: text })}
                        multiline
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: colors.palette.neutral100,
                        }}
                    />
                </View>
            </View>

            <View style={$generalContainer}>
                <Text text="Social Links" preset="formLabel" />
                <View style={$generalLinksContainer}>
                    <TextField
                        label="Twitter/X"
                        value={infos.twitter}
                        onChangeText={(text: string) => setInfos({ ...infos, ["twitter"]: text })}
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: colors.palette.neutral100,
                        }}
                    />
                    <TextField
                        label="Linkedin"
                        value={infos.linkedin}
                        onChangeText={(text: string) => setInfos({ ...infos, ["linkedin"]: text })}
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: colors.palette.neutral100,
                        }}
                    />
                    <TextField
                        label="Facebook"
                        value={infos.facebook}
                        onChangeText={(text: string) => setInfos({ ...infos, ["facebook"]: text })}
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: colors.palette.neutral100,
                        }}
                    />
                    <TextField
                        label="Instagram"
                        value={infos.instagram}
                        onChangeText={(text: string) => setInfos({ ...infos, ["instagram"]: text })}
                        inputWrapperStyle={{
                            borderRadius: spacing.xs,
                            backgroundColor: colors.palette.neutral100,
                        }}
                    />
                </View>
            </View>

            <Button
                style={$btn}
                textStyle={{ color: colors.palette.neutral100 }}
                onPress={() => router.push("/PersonalInfos")}
            >
                Save changes
            </Button>
        </Screen>
    )
},
)

export default EditPersonalInfosScreen

const $container: ViewStyle = {
    paddingHorizontal: spacing.md,
    gap: spacing.xl,
    paddingBottom: 70,
}

const $headerContainer: ViewStyle = {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
}

const $generalContainer: ViewStyle = {
    gap: spacing.md,
}

const $generalLinksContainer: ViewStyle = {
    backgroundColor: colors.palette.neutral100,
    borderRadius: spacing.xs,
    padding: spacing.md,
    gap: spacing.lg,
}

const $btn: ViewStyle = {
    backgroundColor: colors.palette.primary600,
    borderWidth: 0,
    borderRadius: spacing.xs,
}
