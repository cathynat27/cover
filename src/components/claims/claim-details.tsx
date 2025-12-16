import { IconSymbol } from '@/src/components/ui/icon-symbol';
import { Claim } from '@/src/types/claims';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import React from 'react';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

interface ClaimDetailsProps {
    claim: Claim | null;
    onBack: () => void;
    loading?: boolean;
    error?: string | null;
    onRefresh?: () => void;
}
// const DEFAULT_API_URL = 'http://192.168.100.218:1337';

// const API_BASE_URL = Constants.expoConfig?.extra?.API_BASE_URL || DEFAULT_API_URL;
const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;


export function ClaimDetails({ claim, onBack, loading, error, onRefresh }: ClaimDetailsProps) {
    const [patientDetailsOpen, setPatientDetailsOpen] = React.useState(false);
    const [claimedItemsOpen, setClaimedItemsOpen] = React.useState(false);
    const [downloading, setDownloading] = React.useState(false);

    const handleDownload = async () => {
        if (!claim?.id) {
            Alert.alert('Error', 'Claim ID not available');
            return;
        }

        try {
            setDownloading(true);
            const url = `${API_BASE_URL}/claims/${claim.id}/download`;
            
            const fileUri = `${FileSystem.documentDirectory}claim_summary_${claim.id}.pdf`;
            const downloadResult = await FileSystem.downloadAsync(url, fileUri);
            
            if (downloadResult.status === 200) {
                const canShare = await Sharing.isAvailableAsync();
                if (canShare) {
                    await Sharing.shareAsync(downloadResult.uri);
                } else {
                    Alert.alert('Success', 'Claim summary downloaded successfully!');
                }
            } else {
                Alert.alert('Error', 'Failed to download claim summary');
            }
        } catch (error) {
            console.error('Download error:', error);
            Alert.alert('Error', 'Failed to download claim summary');
        } finally {
            setDownloading(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Approved':
                return '#10B981';
            case 'Pending':
                return '#F59E0B';
            case 'Denied':
                return '#EF4444';
            default:
                return '#6B7280';
        }
    };

    const getStatusBackgroundColor = (status: string) => {
        switch (status) {
            case 'Approved':
                return '#D1FAE5';
            case 'Pending':
                return '#FEF3C7';
            case 'Denied':
                return '#FEE2E2';
            default:
                return '#F3F4F6';
        }
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#000" />
                </Pressable>
    
                <Text style={styles.headerTitle}>Claim Details</Text>
                <Pressable style={styles.menuButton}>
                    <IconSymbol size={24} name="ellipsis" color="#111827" />
                </Pressable>
            </View>

            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#275B62" />
                    <Text style={styles.loadingText}>Loading claim details...</Text>
                </View>
            ) : error ? (
                <View style={styles.errorContainer}>
                    <IconSymbol size={48} name="exclamationmark.triangle" color="#EF4444" />
                    <Text style={styles.errorText}>{error}</Text>
                    {onRefresh && (
                        <Pressable style={styles.retryButton} onPress={onRefresh}>
                            <Text style={styles.retryButtonText}>Retry</Text>
                        </Pressable>
                    )}
                </View>
            ) : !claim ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>Claim not found</Text>
                </View>
            ) : (
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Claim ID and Status */}
                <View style={styles.section}>
                    <Text style={styles.claimId}>Claim {claim.displayId}</Text>
                    <Text style={styles.submittedDate}>Submitted on: {claim.submittedDate}</Text>
                    <View
                        style={[
                            styles.statusBadge,
                            { backgroundColor: getStatusBackgroundColor(claim.status) },
                        ]}
                    >
                        <Text
                            style={[
                                styles.statusBadgeText,
                                { color: getStatusColor(claim.status) },
                            ]}
                        >
                            {claim.status}
                        </Text>
                    </View>
                </View>

                {/* Claim Summary */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Claim Summary</Text>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Total Amount Claimed</Text>
                        <Text style={styles.summaryValue}>
                            ${claim.totalAmountClaimed.toFixed(2)}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Total Amount Approved</Text>
                        <Text style={styles.summaryValue}>
                            ${claim.totalAmountApproved.toFixed(2)}
                        </Text>
                    </View>
                    <View style={[styles.summaryRow, styles.summaryRowLast]}>
                        <Text style={[styles.summaryLabel, styles.amountPaidLabel]}>
                            Amount Paid
                        </Text>
                        <Text style={styles.amountPaidValue}>
                            ${claim.amountPaid.toFixed(2)}
                        </Text>
                    </View>
                </View>

                {/* Patient Details */}
                <View style={styles.card}>
                    <Pressable
                        style={styles.cardHeader}
                        onPress={() => setPatientDetailsOpen(!patientDetailsOpen)}
                    >
                        <Text style={styles.cardTitle}>Patient Details</Text>
                        <IconSymbol
                            size={20}
                            name={patientDetailsOpen ? "chevron.up" : "chevron.down"}
                            color="#6B7280"
                        />
                    </Pressable>
                    {patientDetailsOpen && (
                        <View style={styles.collapsibleContent}>
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Patient Name</Text>
                                <Text style={styles.detailValue}>{claim.patientDetails.name}</Text>
                            </View>
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Policy Number</Text>
                                <Text style={styles.detailValue}>
                                    {claim.patientDetails.policyNumber}
                                </Text>
                            </View>
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Provider</Text>
                                <Text style={styles.detailValue}>{claim.patientDetails.provider}</Text>
                            </View>
                        </View>
                    )}
                </View>

                {/* Claimed Items */}
                <View style={styles.card}>
                    <Pressable
                        style={styles.cardHeader}
                        onPress={() => setClaimedItemsOpen(!claimedItemsOpen)}
                    >
                        <Text style={styles.cardTitle}>Claimed Items</Text>
                        <IconSymbol
                            size={20}
                            name={claimedItemsOpen ? "chevron.up" : "chevron.down"}
                            color="#6B7280"
                        />
                    </Pressable>
                    {claimedItemsOpen && (
                        <View style={styles.collapsibleContent}>
                            {claim.claimedItems.map((item, index) => (
                                <View key={index} style={styles.itemCard}>
                                    <Text style={styles.itemName}>{item.name}</Text>
                                    <Text style={styles.itemDate}>Date of Service: {item.dateOfService}</Text>
                                    <View style={styles.itemAmounts}>
                                        <View style={styles.itemAmountRow}>
                                            <Text style={styles.itemAmountLabel}>Billed: ${item.billed.toFixed(2)}</Text>
                                            <Text style={styles.itemAmountValue}>
                                                Covered: <Text style={styles.coveredAmount}>${item.covered.toFixed(2)}</Text>
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}
                </View>

                {/* Documents */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Documents</Text>
                    {claim.documents.map((doc, index) => (
                        <View key={index} style={styles.documentRow}>
                            <View style={styles.documentIcon}>
                                <IconSymbol size={20} name="doc.text.fill" color="#275B62" />
                            </View>
                            <View style={styles.documentInfo}>
                                <Text style={styles.documentName}>{doc.name}</Text>
                                <Text style={styles.documentSize}>{doc.size}</Text>
                            </View>
                            <Pressable style={styles.viewButton}>
                                <Text style={styles.viewButtonText}>View</Text>
                            </Pressable>
                        </View>
                    ))}
                </View>

                {/* Download Button */}
                <Pressable 
                    style={[styles.downloadButton, downloading && styles.downloadButtonDisabled]} 
                    onPress={handleDownload}
                    disabled={downloading}
                >
                    {downloading ? (
                        <ActivityIndicator size="small" color="#FFFFFF" />
                    ) : (
                        <IconSymbol size={20} name="arrow.down.circle.fill" color="#FFFFFF" />
                    )}
                    <Text style={styles.downloadButtonText}>
                        {downloading ? 'Downloading...' : 'Download Claim Summary'}
                    </Text>
                </Pressable>

                <View style={styles.bottomPadding} />
            </ScrollView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    backButton: {
        padding: 8,
        marginRight: 4,
        minWidth: 40,
        minHeight: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    backButtonText: {
        fontSize: 32,
        fontWeight: '400',
        color: '#111827',
        lineHeight: 32,
        fontFamily: 'Manrope_400Regular',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#111827',
        fontFamily: 'PlayfairDisplay_700Bold',
    },
    menuButton: {
        padding: 4,
    },
    content: {
        flex: 1,
    },
    section: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 16,
    },
    claimId: {
        fontSize: 24,
        color: '#111827',
        marginBottom: 4,
        fontFamily: 'PlayfairDisplay_700Bold',
    },
    submittedDate: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 12,
        fontFamily: 'Manrope_400Regular',
    },
    statusBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    statusBadgeText: {
        fontSize: 14,
        fontWeight: '600',
        fontFamily: 'Manrope_700Bold',
    },
    card: {
        backgroundColor: '#FFFFFF',
        marginTop: 12,
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 0,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 16,
        fontFamily: 'PlayfairDisplay_700Bold',
    },
    collapsibleContent: {
        marginTop: 16,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    summaryRowLast: {
        borderBottomWidth: 0,
        paddingTop: 12,
    },
    summaryLabel: {
        fontSize: 14,
        color: '#6B7280',
        fontFamily: 'Manrope_400Regular',
    },
    summaryValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
        fontFamily: 'Manrope_700Bold',
    },
    amountPaidLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
        fontFamily: 'Manrope_700Bold',
    },
    amountPaidValue: {
        fontSize: 18,
        fontWeight: '700',
        color: '#275B62',
        fontFamily: 'PlayfairDisplay_700Bold',
    },
    detailRow: {
        marginBottom: 16,
    },
    detailLabel: {
        fontSize: 13,
        color: '#6B7280',
        marginBottom: 4,
        fontFamily: 'Manrope_400Regular',
    },
    detailValue: {
        fontSize: 15,
        fontWeight: '500',
        color: '#111827',
        fontFamily: 'Manrope_400Regular',
    },
    itemCard: {
        backgroundColor: '#F9FAFB',
        padding: 16,
        borderRadius: 8,
        marginBottom: 12,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 4,
        fontFamily: 'Manrope_700Bold',
    },
    itemDate: {
        fontSize: 13,
        color: '#6B7280',
        marginBottom: 8,
        fontFamily: 'Manrope_400Regular',
    },
    itemAmounts: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    itemAmountRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flex: 1,
    },
    itemAmountLabel: {
        fontSize: 13,
        color: '#6B7280',
        fontFamily: 'Manrope_400Regular',
    },
    itemAmountValue: {
        fontSize: 13,
        color: '#6B7280',
        fontFamily: 'Manrope_400Regular',
    },
    coveredAmount: {
        fontWeight: '600',
        color: '#275B62',
        fontFamily: 'Manrope_700Bold',
    },
    documentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    documentIcon: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: '#D4E4E6',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    documentInfo: {
        flex: 1,
    },
    documentName: {
        fontSize: 14,
        fontWeight: '500',
        color: '#111827',
        marginBottom: 2,
        fontFamily: 'Manrope_400Regular',
    },
    documentSize: {
        fontSize: 12,
        color: '#9CA3AF',
        fontFamily: 'Manrope_400Regular',
    },
    viewButton: {
        paddingHorizontal: 16,
        paddingVertical: 6,
    },
    viewButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#275B62',
        fontFamily: 'Manrope_700Bold',
    },
    downloadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#275B62',
        marginHorizontal: 20,
        marginTop: 20,
        paddingVertical: 14,
        borderRadius: 10,
        gap: 8,
    },
    downloadButtonDisabled: {
        opacity: 0.6,
    },
    downloadButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
        fontFamily: 'Manrope_700Bold',
    },
    bottomPadding: {
        height: 20,
    },
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: '#6B7280',
        fontFamily: 'Manrope_400Regular',
    },
    errorContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
        paddingHorizontal: 40,
    },
    errorText: {
        marginTop: 16,
        fontSize: 16,
        color: '#EF4444',
        textAlign: 'center',
        fontFamily: 'Manrope_400Regular',
    },
    retryButton: {
        marginTop: 20,
        paddingHorizontal: 24,
        paddingVertical: 12,
        backgroundColor: '#275B62',
        borderRadius: 8,
    },
    retryButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
        fontFamily: 'Manrope_700Bold',
    },
});
