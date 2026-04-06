import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { FONTS, FONT_SIZES, FONT_WEIGHTS } from '../constants/typography';
import { COLORS } from '../constants/colors';

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Metter</Text>
          <Text style={styles.subtitle}>Wakaline Logistics</Text>
        </View>

        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome to Metter</Text>
          <Text style={styles.descriptionText}>
            Your reliable delivery management solution
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Create Order</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Track Delivery</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Calculate Price</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Connected to Waka Line Logistics API
          </Text>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND.WHITE,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  title: {
    fontSize: FONT_SIZES.XXLARGE,
    fontWeight: FONT_WEIGHTS.BOLD,
    fontFamily: FONTS.FAMILY.PRIMARY,
    color: COLORS.BRAND.ACCENT,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.FAMILY.PRIMARY,
    color: COLORS.BRAND.DARK,
    fontWeight: FONT_WEIGHTS.MEDIUM,
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 60,
  },
  welcomeText: {
    fontSize: FONT_SIZES.XLARGE,
    fontWeight: FONT_WEIGHTS.SEMIBOLD,
    fontFamily: FONTS.FAMILY.PRIMARY,
    color: COLORS.BRAND.DARK,
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.FAMILY.PRIMARY,
    color: COLORS.TEXT.SECONDARY,
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 16,
  },
  primaryButton: {
    backgroundColor: COLORS.BRAND.ACCENT,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: COLORS.BRAND.ACCENT,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButtonText: {
    color: COLORS.BACKGROUND.WHITE,
    fontSize: FONT_SIZES.LARGE,
    fontWeight: FONT_WEIGHTS.SEMIBOLD,
    fontFamily: FONTS.FAMILY.PRIMARY,
  },
  secondaryButton: {
    backgroundColor: COLORS.BACKGROUND.WHITE,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.BRAND.ACCENT,
  },
  secondaryButtonText: {
    color: COLORS.BRAND.ACCENT,
    fontSize: FONT_SIZES.LARGE,
    fontWeight: FONT_WEIGHTS.SEMIBOLD,
    fontFamily: FONTS.FAMILY.PRIMARY,
  },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.FAMILY.PRIMARY,
    color: COLORS.TEXT.TERTIARY,
    marginBottom: 4,
  },
  versionText: {
    fontSize: 10,
    fontFamily: FONTS.FAMILY.PRIMARY,
    color: COLORS.TEXT.LIGHT,
  },
});

export default HomeScreen;
