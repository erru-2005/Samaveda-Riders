import { View, Text, ScrollView } from "react-native";
import React, { useState } from "react";
import { windowHeight, windowWidth } from "@/themes/app.constant";
import ProgressBar from "@/components/common/progress.bar";
import styles from "../signup/styles";
import { useTheme } from "@react-navigation/native";
import TitleView from "@/components/signup/title.view";
import Input from "@/components/common/input";
import SelectInput from "@/components/common/select-input";
import Button from "@/components/common/button";
import color from "@/themes/app.colors";
import { router, useLocalSearchParams } from "expo-router";
import axios from "axios";
import { Toast } from "react-native-toast-notifications";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { external } from "@/styles/external.style";

export default function DocumentVerificationScreen() {
  const driverData = useLocalSearchParams();
  const { colors } = useTheme();
  const [showWarning, setShowWarning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    vehicleType: "Car",
    registrationNumber: "",
    registrationDate: "",
    drivingLicenseNumber: "",
    color: "",
    rate: "",
  });

  const handleChange = (key: string, value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const handleSubmit = async () => {
    // Basic validation
    if (
      !formData.registrationNumber ||
      !formData.registrationDate ||
      !formData.drivingLicenseNumber ||
      !formData.color ||
      !formData.rate
    ) {
      setShowWarning(true);
      return;
    }

    setLoading(true);
    const driver = {
      ...driverData,
      vehicle_type: formData.vehicleType,
      registration_number: formData.registrationNumber,
      registration_date: formData.registrationDate,
      driving_license: formData.drivingLicenseNumber,
      vehicle_color: formData.color,
      rate: formData.rate,
    };

    await axios
      .post(`${process.env.EXPO_PUBLIC_SERVER_URI}/driver/create-driver`, driver)
      .then(async (res) => {
        setLoading(false);
        await AsyncStorage.setItem("accessToken", res.data.accessToken);
        router.push("/(tabs)/home");
      })
      .catch((error) => {
        setLoading(false);
        Toast.show(error.response?.data?.message || error.message, {
          placement: "bottom",
          type: "danger",
        });
      });
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View>
        <Text
          style={{
            fontFamily: "TT-Octosquares-Medium",
            fontSize: windowHeight(25),
            paddingTop: windowHeight(40),
            textAlign: "center",
          }}
        >
          Ride Wave
        </Text>
        <View style={{ padding: windowWidth(20) }}>
          <ProgressBar fill={2} />
          <View
            style={[
              styles.subView,
              { backgroundColor: colors.background, marginTop: windowHeight(20) },
            ]}
          >
            <View style={styles.space}>
              <TitleView
                title={"Vehicle Registration"}
                subTitle={"Explore your life by joining Ride Wave"}
              />
              <View style={[external.mt_20]}>
                <SelectInput
                  title="Vehicle Type"
                  placeholder="Choose your vehicle type"
                  value={formData.vehicleType}
                  onValueChange={(text) => handleChange("vehicleType", text)}
                  showWarning={showWarning && formData.vehicleType === ""}
                  warning={"Please choose your vehicle type!"}
                  items={[
                    { label: "Car", value: "Car" },
                    { label: "Motorcycle", value: "Motorcycle" },
                    { label: "CNG", value: "CNG" },
                  ]}
                />
              </View>
              <View style={[external.mt_20]}>
                <Input
                  title="Registration Number"
                  placeholder="Enter vehicle registration number"
                  keyboardType="default"
                  value={formData.registrationNumber}
                  onChangeText={(text) =>
                    handleChange("registrationNumber", text)
                  }
                  showWarning={showWarning && formData.registrationNumber === ""}
                  warning={"Please enter your vehicle registration number!"}
                />
              </View>
              <View style={[external.mt_20]}>
                <Input
                  title="Vehicle Registration Date"
                  placeholder="Enter vehicle registration date"
                  value={formData.registrationDate}
                  onChangeText={(text) => handleChange("registrationDate", text)}
                  showWarning={showWarning && formData.registrationDate === ""}
                  warning={"Please enter your vehicle registration date!"}
                />
              </View>
              <View style={[external.mt_20]}>
                <Input
                  title={"Driving License Number"}
                  placeholder={"Enter your driving license number"}
                  keyboardType="default"
                  value={formData.drivingLicenseNumber}
                  onChangeText={(text) =>
                    handleChange("drivingLicenseNumber", text)
                  }
                  showWarning={
                    showWarning && formData.drivingLicenseNumber === ""
                  }
                  warning={"Please enter your driving license number!"}
                />
              </View>
              <View style={[external.mt_20]}>
                <Input
                  title={"Vehicle Color"}
                  placeholder={"Enter your vehicle color"}
                  value={formData.color}
                  onChangeText={(text) => handleChange("color", text)}
                  showWarning={showWarning && formData.color === ""}
                  warning={"Please enter your vehicle color!"}
                />
              </View>
              <View style={[external.mt_20]}>
                <Input
                  title={"Rate per km"}
                  placeholder={"Charge per km (e.g. 20)"}
                  keyboardType="number-pad"
                  value={formData.rate}
                  onChangeText={(text) => handleChange("rate", text)}
                  showWarning={showWarning && formData.rate === ""}
                  warning={"Please enter your rate!"}
                />
              </View>
            </View>
            <View style={[styles.margin, { marginTop: windowHeight(40) }]}>
              <Button
                onPress={() => handleSubmit()}
                title={"Submit"}
                height={windowHeight(35)}
                backgroundColor={color.buttonBg}
                textColor={color.whiteColor}
                disabled={loading}
              />
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
