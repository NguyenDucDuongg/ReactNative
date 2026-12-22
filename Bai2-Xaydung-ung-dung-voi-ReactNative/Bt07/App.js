
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable
} from 'react-native';

const services = [
  { id: 1, name: 'Chăm sóc da mặt', duration: '60 phút', price: '250.000đ', icon: '🌸' },
  { id: 2, name: 'Massage thư giãn', duration: '45 phút', price: '200.000đ', icon: '💆' },
  { id: 3, name: 'Chăm sóc tóc', duration: '90 phút', price: '300.000đ', icon: '💇' },
  { id: 4, name: 'Làm móng', duration: '40 phút', price: '150.000đ', icon: '💅' }
];

const dates = ['18/12', '19/12', '20/12', '21/12'];
const times = ['09:00', '10:00', '13:30', '15:00', '16:30'];

export default function App() {
  const [screen, setScreen] = useState('home');
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('18/12');
  const [selectedTime, setSelectedTime] = useState('09:00');
  const [customerName, setCustomerName] = useState('');

  const openBooking = () => {
    setScreen('booking');
  };

  const confirmBooking = () => {
    if (!customerName.trim()) {
      alert('Vui lòng nhập họ tên của bạn!');
      return;
    }
    setScreen('confirmation');
  };

  const Button = ({ title, onPress }) => (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );

  const ServiceCard = ({ item }) => (
    <Pressable
      style={styles.serviceCard}
      onPress={() => {
        setSelectedService(item);
        setScreen('detail');
      }}
    >
      <Text style={styles.serviceIcon}>{item.icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.serviceName}>{item.name}</Text>
        <Text style={styles.subText}>{item.duration}</Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );

  const BookingSummary = () => (
    <View style={styles.summary}>
      <Text style={styles.summaryTitle}>Thông tin lịch hẹn</Text>
      <Text style={styles.summaryText}>Dịch vụ: {selectedService?.name}</Text>
      <Text style={styles.summaryText}>Khách hàng: {customerName}</Text>
      <Text style={styles.summaryText}>Ngày: {selectedDate}</Text>
      <Text style={styles.summaryText}>Giờ: {selectedTime}</Text>
      <Text style={styles.price}>Tổng tiền: {selectedService?.price}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {screen === 'home' && (
        <View>
          <View style={styles.banner}>
            <Text style={styles.bannerTitle}>LUMI SPA</Text>
            <Text style={styles.bannerText}>Chăm sóc bản thân, tận hưởng thư giãn</Text>
          </View>

          <Text style={styles.heading}>Dịch vụ của chúng tôi</Text>
          {services.map(item => (
            <ServiceCard key={item.id} item={item} />
          ))}
        </View>
      )}

      {screen === 'detail' && selectedService && (
        <View>
          <Text style={styles.heading}>Chi tiết dịch vụ</Text>
          <View style={styles.detailCard}>
            <Text style={styles.bigIcon}>{selectedService.icon}</Text>
            <Text style={styles.serviceName}>{selectedService.name}</Text>
            <Text style={styles.subText}>Thời lượng: {selectedService.duration}</Text>
            <Text style={styles.price}>{selectedService.price}</Text>
            <Text style={styles.description}>
              Trải nghiệm dịch vụ chuyên nghiệp, giúp bạn thư giãn và chăm sóc bản thân.
            </Text>
          </View>
          <Button title="Đặt lịch ngay" onPress={openBooking} />
          <Button title="Quay lại" onPress={() => setScreen('home')} />
        </View>
      )}

      {screen === 'booking' && (
        <View>
          <Text style={styles.heading}>Đặt lịch dịch vụ</Text>

          <Text style={styles.label}>Họ và tên</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập họ tên của bạn"
            value={customerName}
            onChangeText={setCustomerName}
          />

          <Text style={styles.label}>Chọn ngày</Text>
          <View style={styles.options}>
            {dates.map(date => (
              <Pressable
                key={date}
                style={[styles.option, selectedDate === date && styles.selected]}
                onPress={() => setSelectedDate(date)}
              >
                <Text style={styles.optionText}>{date}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>Chọn giờ</Text>
          <View style={styles.options}>
            {times.map(time => (
              <Pressable
                key={time}
                style={[styles.option, selectedTime === time && styles.selected]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={styles.optionText}>{time}</Text>
              </Pressable>
            ))}
          </View>

          <BookingSummary />
          <Button title="Xác nhận đặt lịch" onPress={confirmBooking} />
          <Button title="Quay lại" onPress={() => setScreen('detail')} />
        </View>
      )}

      {screen === 'confirmation' && (
        <View>
          <Text style={styles.successIcon}>✓</Text>
          <Text style={styles.heading}>Đặt lịch thành công!</Text>
          <Text style={styles.subText}>
            Cảm ơn bạn đã lựa chọn LUMI SPA.
          </Text>
          <BookingSummary />
          <Button
            title="Thay đổi lịch hẹn"
            onPress={() => setScreen('booking')}
          />
          <Button
            title="Về trang chủ"
            onPress={() => setScreen('home')}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5FC',
    padding: 18
  },
  banner: {
    backgroundColor: '#7956A8',
    padding: 28,
    borderRadius: 18,
    marginTop: 25,
    marginBottom: 25
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold'
  },
  bannerText: {
    color: '#F2EAFB',
    marginTop: 8
  },
  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#39264D',
    marginBottom: 18,
    marginTop: 15
  },
  serviceCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center'
  },
  serviceIcon: {
    fontSize: 35,
    marginRight: 15
  },
  serviceName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#39264D'
  },
  subText: {
    color: '#777',
    marginTop: 5
  },
  price: {
    color: '#7956A8',
    fontWeight: 'bold',
    marginTop: 7
  },
  arrow: {
    fontSize: 28,
    color: '#7956A8'
  },
  button: {
    backgroundColor: '#7956A8',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  },
  detailCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 16,
    alignItems: 'center'
  },
  bigIcon: {
    fontSize: 65,
    marginBottom: 15
  },
  description: {
    color: '#666',
    textAlign: 'center',
    marginTop: 15,
    lineHeight: 23
  },
  label: {
    fontWeight: 'bold',
    color: '#39264D',
    marginTop: 15,
    marginBottom: 8
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD'
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9
  },
  option: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD'
  },
  selected: {
    backgroundColor: '#E9DDF6',
    borderColor: '#7956A8'
  },
  optionText: {
    color: '#39264D',
    fontWeight: '600'
  },
  summary: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginTop: 22
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#39264D',
    marginBottom: 12
  },
  summaryText: {
    color: '#555',
    marginBottom: 9
  },
  successIcon: {
    fontSize: 65,
    color: '#36A66A',
    textAlign: 'center',
    marginTop: 30
  }
});
