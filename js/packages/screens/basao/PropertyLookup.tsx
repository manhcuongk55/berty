import React from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from '@ui-kitten/components'

export const PropertyLookup: React.FC = () => {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text category='h1'>Tra cứu BĐS</Text>
                <Text category='s1' style={styles.subtitle}>
                    Xem Property Digital Passport, quy hoạch và lịch sử giao dịch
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
