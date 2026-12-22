
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const BLUE = '#356AE6';
const DARK = '#172B4D';
const BG = '#F4F7FC';

// COMPONENT 1: HEADER
function Header() {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>XIN CHÀO, SINH VIÊN 👋</Text>
        <Text style={styles.name}>Nguyễn Đức Dưỡng</Text>
        <Text style={styles.studentId}>Chào mừng bạn quay trở lại!</Text>
      </View>

      <TouchableOpacity style={styles.avatar}>
        <Ionicons name="person" size={30} color={BLUE} />
      </TouchableOpacity>
    </View>
  );
}

// COMPONENT 2: STAT CARD
function StatCard({ icon, title, value, color, background }) {
  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: background }]}>
        <Ionicons name={icon} size={23} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );
}

// COMPONENT 3: COURSE CARD
function CourseCard({ icon, title, teacher, progress, color }) {
  return (
    <View style={styles.courseCard}>
      <View style={styles.courseTop}>
        <View style={[styles.courseIcon, { backgroundColor: color + '18' }]}>
          <Ionicons name={icon} size={27} color={color} />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.courseName}>{title}</Text>
          <Text style={styles.teacher}>{teacher}</Text>
        </View>

        <Ionicons name="chevron-forward" size={21} color="#A0AABB" />
      </View>

      <View style={styles.progressInfo}>
        <Text style={styles.progressLabel}>Tiến độ học tập</Text>
        <Text style={[styles.progressPercent, { color }]}>
          {progress}%
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress}%`, backgroundColor: color },
          ]}
        />
      </View>

      <TouchableOpacity
        style={styles.continueButton}
        onPress={() => alert('Bạn đã chọn môn ' + title)}
      >
        <Text style={[styles.continueText, { color }]}>Tiếp tục học</Text>
        <Ionicons name="arrow-forward" size={16} color={color} />
      </TouchableOpacity>
    </View>
  );
}

// COMPONENT 4: BOTTOM MENU
function BottomMenu({ active, onChange }) {
  const menus = [
    { id: 'home', icon: 'home-outline', label: 'Trang chủ' },
    { id: 'courses', icon: 'book-outline', label: 'Khóa học' },
    { id: 'schedule', icon: 'calendar-outline', label: 'Lịch học' },
    { id: 'profile', icon: 'person-outline', label: 'Cá nhân' },
  ];

  return (
    <View style={styles.bottomMenu}>
      {menus.map(item => (
        <TouchableOpacity
          key={item.id}
          style={styles.menuItem}
          onPress={() => onChange(item.id)}
        >
          <Ionicons
            name={item.icon}
            size={23}
            color={active === item.id ? BLUE : '#9AA5B5'}
          />
          <Text
            style={[
              styles.menuText,
              active === item.id && styles.menuActive,
            ]}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// MAIN APP
export default function App() {
  const [active, setActive] = useState('home');

  const courses = [
    {
      icon: 'code-slash-outline',
      title: 'Lập trình NodeJS',
      teacher: 'Giảng viên: Cao Lương Khôi',
      progress: 75,
      color: '#356AE6',
    },
    {
      icon: 'phone-portrait-outline',
      title: 'React Native',
      teacher: 'Giảng viên: Cao Đình Phong',
      progress: 60,
      color: '#8B5CF6',
    },
    {
      icon: 'server-outline',
      title: 'Cơ sở dữ liệu',
      teacher: 'Giảng viên: Nguyễn Phùng Tuấn Tú',
      progress: 90,
      color: '#16A36A',
    },
    {
      icon: 'laptop-outline',
      title: 'Phát triển ứng dụng',
      teacher: 'Giảng viên: Nguyễn Đức Phát',
      progress: 40,
      color: '#F29C38',
    },
  ];

  const renderContent = () => {
    if (active === 'courses') {
      return (
        <>
          <Text style={styles.sectionTitle}>Tất cả khóa học</Text>
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </>
      );
    }

    if (active === 'schedule') {
      return (
        <View style={styles.infoCard}>
          <Ionicons name="calendar" size={45} color={BLUE} />
          <Text style={styles.infoTitle}>Lịch học của tôi</Text>
          <Text style={styles.infoDescription}>
            Thứ 2: Lập trình NodeJS - 7:00
          </Text>
          <Text style={styles.infoDescription}>
            Thứ 4: React Native - 13:00
          </Text>
          <Text style={styles.infoDescription}>
            Thứ 6: Cơ sở dữ liệu - 7:00
          </Text>
        </View>
      );
    }

    if (active === 'profile') {
      return (
        <View style={styles.infoCard}>
          <View style={styles.largeAvatar}>
            <Ionicons name="person" size={45} color={BLUE} />
          </View>
          <Text style={styles.infoTitle}>Nguyễn Đức Dưỡng</Text>
          <Text style={styles.infoDescription}>Sinh viên Công nghệ thông tin</Text>
          <Text style={styles.infoDescription}>Ứng dụng: LearningApp</Text>
        </View>
      );
    }

    return (
      <>
        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerSmall}>HỌC TẬP MỖI NGÀY</Text>
            <Text style={styles.bannerTitle}>
              Chinh phục{'\n'}kiến thức mới!
            </Text>
            <Text style={styles.bannerDescription}>
              Học tập hôm nay, thành công ngày mai.
            </Text>
          </View>
          <Ionicons name="school" size={75} color="#DCE7FF" />
        </View>

        <Text style={styles.sectionTitle}>Thống kê học tập</Text>

        <View style={styles.statRow}>
          <StatCard
            icon="book"
            title="Khóa học"
            value="08"
            color="#356AE6"
            background="#E8EFFF"
          />
          <StatCard
            icon="checkmark-circle"
            title="Hoàn thành"
            value="03"
            color="#16A36A"
            background="#E5F8EF"
          />
          <StatCard
            icon="time"
            title="Đang học"
            value="05"
            color="#F29C38"
            background="#FFF3E3"
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Khóa học của tôi</Text>
          <TouchableOpacity onPress={() => setActive('courses')}>
            <Text style={styles.seeAll}>Xem tất cả →</Text>
          </TouchableOpacity>
        </View>

        {courses.slice(0, 3).map((course, index) => (
          <CourseCard key={index} {...course} />
        ))}
      </>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={BG} barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {active === 'home' && <Header />}

        {active !== 'home' && (
          <View style={styles.pageHeader}>
            <Text style={styles.pageTitle}>
              {active === 'courses'
                ? 'Khóa học'
                : active === 'schedule'
                ? 'Lịch học'
                : 'Cá nhân'}
            </Text>
          </View>
        )}

        {renderContent()}
      </ScrollView>

      <BottomMenu active={active} onChange={setActive} />
    </SafeAreaView>
  );
}

// STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 23,
  },
  greeting: {
    fontSize: 11,
    fontWeight: 'bold',
    color: BLUE,
    letterSpacing: 1,
  },
  name: {
    fontSize: 21,
    fontWeight: 'bold',
    color: DARK,
    marginTop: 6,
  },
  studentId: {
    fontSize: 12,
    color: '#8793A5',
    marginTop: 5,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: '#E8EFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  banner: {
    backgroundColor: BLUE,
    borderRadius: 22,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  bannerSmall: {
    color: '#DCE7FF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  bannerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
    lineHeight: 32,
  },
  bannerDescription: {
    fontSize: 10,
    color: '#E2EAFF',
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: DARK,
    marginBottom: 14,
  },
  statRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 25,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 5,
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: DARK,
  },
  statTitle: {
    fontSize: 10,
    color: '#8290A3',
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAll: {
    color: BLUE,
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  courseCard: {
    backgroundColor: 'white',
    borderRadius: 17,
    padding: 15,
    marginBottom: 13,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 5,
  },
  courseTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  courseIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  courseName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: DARK,
  },
  teacher: {
    fontSize: 10,
    color: '#8A96A6',
    marginTop: 5,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 11,
    color: '#8995A4',
  },
  progressPercent: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  progressBackground: {
    height: 7,
    borderRadius: 10,
    backgroundColor: '#EDF0F5',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 5,
    marginTop: 13,
  },
  continueText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  bottomMenu: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingBottom: 17,
    borderTopWidth: 1,
    borderTopColor: '#EDF0F5',
    justifyContent: 'space-around',
  },
  menuItem: {
    flex: 1,
    alignItems: 'center',
    gap: 5,
  },
  menuText: {
    fontSize: 10,
    color: '#9AA5B5',
  },
  menuActive: {
    color: BLUE,
    fontWeight: 'bold',
  },
  pageHeader: {
    marginBottom: 25,
    marginTop: 10,
  },
  pageTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: DARK,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginTop: 15,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: DARK,
    marginVertical: 15,
  },
  infoDescription: {
    fontSize: 13,
    color: '#7D8999',
    marginTop: 10,
    textAlign: 'center',
  },
  largeAvatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#E8EFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
