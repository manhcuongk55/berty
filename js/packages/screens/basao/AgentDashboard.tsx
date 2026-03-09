import React from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from '@ui-kitten/components'

export const AgentDashboard: React.FC = () => {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text category='h1'>BrokAI Dashboard</Text>
                <Text category='s1' style={styles.subtitle}>
                    Quản lý khách hàng, tự động marketing và chia hoa hồng
                </Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E2D',
    },
    content: {
        padding: 24,
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },
    subtitle: {
        marginTop: 12,
        color: '#8F9BB3',
        textAlign: 'center',
    },
})
