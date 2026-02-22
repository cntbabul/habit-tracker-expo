
import { observer } from "mobx-react-lite"
import React, { FC } from "react"
import { View, ViewStyle } from "react-native"

import { Text, Screen, Icon, TextField, Button } from "app/components"
import { useRouter } from "expo-router"
import { colors, spacing } from "../src/theme"

const EditPasswordScreen: FC = observer(function EditPasswordScreen() {
    const router = useRouter()
    const [infos, setInfos] = React.useState({
        current_password: "",
        new_password: "",
        confirm_new_password: "",
    })

    return (
        <Screen preset="scroll" safeAreaEdges={["top", "bottom"]} contentContainerStyle={$container}>
            <View style={$headerContainer}>
                <Icon icon="back" color={colors.text} onPress={() => router.back()} />
                <Text text="Edit password" preset="heading" size="lg" />
            </View>

            <View style={$generalLinksContainer}>
                <TextField
                    label="Current password"
                    value={infos.current_password}
                    secureTextEntry
                    onChangeText={(text) => setInfos({ ...infos, ["current_password"]: text })}
                    inputWrapperStyle={{
                        borderRadius: spacing.xs,
                        backgroundColor: colors.palette.neutral100,
                    }}
                />
                <TextField
                    label="New password"
                    secureTextEntry
                    value={infos.new_password}
                    onChangeText={(text) => setInfos({ ...infos, ["new_password"]: text })}
                    inputWrapperStyle={{
                        borderRadius: spacing.xs,
                        backgroundColor: colors.palette.neutral100,
                    }}
                />
                <TextField
                    label="Confirm new password"
                    secureTextEntry
                    value={infos.confirm_new_password}
                    onChangeText={(text) => setInfos({ ...infos, ["confirm_new_password"]: text })}
                    inputWrapperStyle={{
                        borderRadius: spacing.xs,
                        backgroundColor: colors.palette.neutral100,
                    }}
                />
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

export default EditPasswordScreen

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
