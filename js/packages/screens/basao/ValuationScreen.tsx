import React from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from '@ui-kitten/components'

export const ValuationScreen: React.FC = () => {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text category='h1'>AI Định giá BĐS</Text>
                <Text category='s1' style={styles.subtitle}>
                    Nhập địa chỉ để AI phân tích giá trị thực tế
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
