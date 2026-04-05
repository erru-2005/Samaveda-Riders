import { View, Text, ScrollView } from "react-native";
import React, { useState, useEffect } from "react";
import { windowHeight, windowWidth } from "@/themes/app.constant";
import ProgressBar from "@/components/common/progress.bar";
import styles from "./styles";
import { useTheme } from "@react-navigation/native";
import TitleView from "@/components/signup/title.view";
import Input from "@/components/common/input";
import SelectInput from "@/components/common/select-input";
import { countryNameItems } from "@/configs/country-name-list";
import Button from "@/components/common/button";
import color from "@/themes/app.colors";
import { router, useLocalSearchParams } from "expo-router";
import { external } from "@/styles/external.style";

export default function SignupScreen() {
  const { phone_number }: any = useLocalSearchParams();
  const { colors } = useTheme();
  const [emailFormatWarning, setEmailFormatWarning] = useState("");
  const [showWarning, setShowWarning] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: phone_number || "",
    email: "",
    country: "India 🇮🇳",
  });

  useEffect(() => {
    if (phone_number) {
      setFormData((prev) => ({ ...prev, phoneNumber: phone_number }));
    }
  }, [phone_number]);

  const handleChange = (key: string, value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const gotoDocument = () => {
    const isEmailEmpty = formData.email.trim() === "";
    const isNameEmpty = formData.name.trim() === "";

    if (isEmailEmpty || isNameEmpty) {
      setShowWarning(true);
      return;
    }

    const driverData = {
      name: formData.name,
      country: formData.country,
      phone_number: formData.phoneNumber,
      email: formData.email,
    };
    router.push({
      pathname: "/(routes)/document-verification",
      params: driverData,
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
          <ProgressBar fill={1} />
          <View
            style={[
              styles.subView,
              { backgroundColor: colors.background, marginTop: windowHeight(20) },
            ]}
          >
            <View style={styles.space}>
              <TitleView
                title={"Create your account"}
                subTitle={"Explore your life by joining Ride Wave"}
              />
              <View style={[external.mt_20]}>
                <Input
                  title="Name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChangeText={(text) => handleChange("name", text)}
                  showWarning={showWarning && formData.name === ""}
                  warning={"Please enter your name!"}
                />
              </View>
              <View style={[external.mt_20]}>
                <SelectInput
                  title="Country"
                  placeholder="Select your country"
                  value={formData.country}
                  onValueChange={(text) => handleChange("country", text)}
                  showWarning={showWarning && formData.country === ""}
                  items={countryNameItems}
                />
              </View>
              <View style={[external.mt_20]}>
                <Input
                  title="Phone Number"
                  placeholder="Enter your phone number"
                  keyboardType="phone-pad"
                  value={formData.phoneNumber}
                  onChangeText={(text) => handleChange("phoneNumber", text)}
                  showWarning={showWarning && formData.phoneNumber === ""}
                  warning={"Please enter your phone number!"}
                  disabled={true} // Phone is verified
                />
              </View>
              <View style={[external.mt_20]}>
                <Input
                  title={"Email Address"}
                  placeholder={"Enter your email address"}
                  keyboardType="email-address"
                  value={formData.email}
                  onChangeText={(text) => handleChange("email", text)}
                  showWarning={
                    showWarning &&
                    (formData.email === "" || emailFormatWarning !== "")
                  }
                  warning={
                    emailFormatWarning !== ""
                      ? "Please enter a valid email!"
                      : "Please enter your email!"
                  }
                  emailFormatWarning={emailFormatWarning}
                />
              </View>
            </View>
            <View style={[styles.margin, { marginTop: windowHeight(40) }]}>
              <Button
                onPress={gotoDocument}
                height={windowHeight(35)}
                title={"Next"}
                backgroundColor={color.buttonBg}
                textColor={color.whiteColor}
              />
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
