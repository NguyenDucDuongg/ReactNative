
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';

const days = [
  'Thứ 2', 'Thứ 3', 'Thứ 4',
  'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'
];

const timeSlots = [
  '07:00 - 07:45',
  '07:50 - 08:35',
  '08:40 - 09:25',
  '09:35 - 10:20',
  '10:25 - 11:10',
];

const classSchedules = {
  '12A1': [
    ['Sinh hoạt', 'Vật lý', 'Văn học', 'Ngoại ngữ', 'Toán', 'Toán', null],
    ['Hóa học', 'Lịch sử', 'Địa lí', 'Văn học', 'Toán', 'Vật lý', null],
    ['Sinh học', 'Tin học', 'GDCD', 'Văn học', 'Vật lý', 'Sinh học', null],
    ['Toán', 'Tin học', null, 'Hóa học', 'Lịch sử', 'Hóa học', null],
    ['Toán', 'Ngoại ngữ', null, 'Ngoại ngữ', 'Sinh hoạt', 'Ngoại ngữ', null],
  ],

  '12A2': [
    ['Sinh hoạt', 'Toán', 'Văn học', 'Vật lý', 'Hóa học', 'Ngoại ngữ', null],
    ['Lịch sử', 'Địa lí', 'Văn học', 'Ngoại ngữ', 'GDCD', 'Lịch sử', null],
    ['GDQP', 'Hóa học', 'Vật lý', 'Hóa học', 'Sinh học', 'Sinh học', null],
    ['Toán', 'Ngoại ngữ', null, 'Toán', 'Vật lý', 'Văn học', null],
    ['Toán', 'Công nghệ', null, 'Toán', 'Sinh hoạt', null, null],
  ],
};

const subjectColors = {
  'Toán': '#DCEBFF',
  'Vật lý': '#D9F2FF',
  'Văn học': '#FFE8E8',
  'Ngoại ngữ': '#E8E0FF',
  'Hóa học': '#FFF0D6',
  'Sinh học': '#DDF5E5',
  'Lịch sử': '#FFE6D9',
  'Địa lí': '#DDF4F0',
  'Tin học': '#E3E7FF',
  'GDCD': '#FFF1C9',
  'GDQP': '#E7E8ED',
  'Công nghệ': '#FCE1F0',
  'Sinh hoạt': '#E4E4E4',
};

const teachers = {
  'Toán': 'Nguyễn Văn An',
  'Vật lý': 'Trần Minh Tuấn',
  'Văn học': 'Lê Thu Hà',
  'Ngoại ngữ': 'Phạm Lan Anh',
  'Hóa học': 'Hoàng Quốc Bảo',
  'Sinh học': 'Nguyễn Thị Mai',
  'Lịch sử': 'Trần Văn Bình',
  'Địa lí': 'Phạm Minh Đức',
  'Tin học': 'Lê Hoàng Nam',
  'GDCD': 'Nguyễn Thu Trang',
  'GDQP': 'Trần Quốc Huy',
  'Công nghệ': 'Phạm Văn Long',
  'Sinh hoạt': 'Giáo viên chủ nhiệm',
};

const rooms = [
  'A101', 'A203', 'B102', 'B205',
  'C301', 'C105',
];

export default function App() {
  const [selectedClass, setSelectedClass] = useState('12A1');
  const [selectedDay, setSelectedDay] = useState(0);

  const schedule = classSchedules[selectedClass];

  const dailySubjects = schedule
    .map((row, index) => ({
      period: index + 1,
      subject: row[selectedDay],
    }))
    .filter(item => item.subject);

  const showSubject = (subject, period) => {
    const room = rooms[(period + selectedDay) % rooms.length];

    Alert.alert(
      subject,
      `Tiết học: ${timeSlots[period - 1]}\n` +
      `Phòng học: ${room}\n` +
      `Giảng viên: ${teachers[subject] || 'Chưa cập nhật'}`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>
            📚 ScheduleApp
          </Text>
          <Text style={styles.headerSubtitle}>
            THỜI KHÓA BIỂU KHỐI 12
          </Text>
        </View>

        {/* STUDENT */}
        <View style={styles.studentBox}>
          <Text style={styles.studentName}>
            Nguyễn Đức Dưỡng
          </Text>
          <Text style={styles.studentInfo}>
            Học sinh · Quản lý lịch học
          </Text>
        </View>

        {/* CLASS SELECT */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Thông tin thời khóa biểu
          </Text>

          <View style={styles.classRow}>
            {['12A1', '12A2'].map(item => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.classButton,
                  selectedClass === item && styles.activeClass,
                ]}
                onPress={() => {
                  setSelectedClass(item);
                  setSelectedDay(0);
                }}
              >
                <Text
                  style={[
                    styles.classText,
                    selectedClass === item && styles.activeClassText,
                  ]}
                >
                  Lớp {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              📅 Ngày áp dụng: 18/12/2026
            </Text>
            <Text style={styles.infoText}>
              🏫 Lớp: {selectedClass}
            </Text>
          </View>
        </View>

        {/* TIMETABLE */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Thời khóa biểu buổi sáng
          </Text>
          <Text style={styles.hint}>
            Nhấn vào tên ngày để xem lịch học.
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={true}
          >
            <View style={styles.table}>

              {/* DAY HEADER */}
              <View style={styles.tableRow}>
                <View style={[styles.cell, styles.headerCell, styles.periodCell]}>
                  <Text style={styles.headerText}>Tiết</Text>
                </View>

                {days.map((day, index) => (
                  <TouchableOpacity
                    key={day}
                    onPress={() => setSelectedDay(index)}
                    style={[
                      styles.cell,
                      styles.headerCell,
                      styles.dayCell,
                      selectedDay === index && styles.selectedHeader,
                    ]}
                  >
                    <Text style={styles.headerText}>
                      {day}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* SUBJECT ROWS */}
              {schedule.map((row, periodIndex) => (
                <View
                  key={periodIndex}
                  style={styles.tableRow}
                >
                  <View style={[
                    styles.cell,
                    styles.periodCell,
                    styles.periodBackground,
                  ]}>
                    <Text style={styles.periodText}>
                      {periodIndex + 1}
                    </Text>
                  </View>

                  {row.map((subject, dayIndex) => (
                    <TouchableOpacity
                      key={dayIndex}
                      style={[
                        styles.cell,
                        styles.subjectCell,
                        styles.dayCell,
                        {
                          backgroundColor: subject
                            ? subjectColors[subject] || '#FFFFFF'
                            : '#FFFFFF',
                        },
                      ]}
                      onPress={() => {
                        setSelectedDay(dayIndex);
                        if (subject) {
                          showSubject(subject, periodIndex + 1);
                        }
                      }}
                    >
                      <Text style={styles.subjectText}>
                        {subject || '—'}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ))}

            </View>
          </ScrollView>
        </View>

        {/* DAILY SCHEDULE */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Chi tiết {days[selectedDay]}
          </Text>

          {dailySubjects.length > 0 ? (
            dailySubjects.map(item => (
              <TouchableOpacity
                key={item.period}
                style={[
                  styles.detailCard,
                  {
                    borderLeftColor:
                      subjectColors[item.subject]
                        ? '#18B8BD'
                        : '#CCCCCC',
                  },
                ]}
                onPress={() =>
                  showSubject(item.subject, item.period)
                }
              >
                <View style={styles.detailTop}>
                  <Text style={styles.detailPeriod}>
                    TIẾT {item.period}
                  </Text>
                  <Text style={styles.detailTime}>
                    {timeSlots[item.period - 1]}
                  </Text>
                </View>

                <Text style={styles.detailSubject}>
                  {item.subject}
                </Text>

                <Text style={styles.detailInfo}>
                  📍 Phòng {rooms[(item.period + selectedDay) % rooms.length]}
                </Text>

                <Text style={styles.detailInfo}>
                  👨‍🏫 {teachers[item.subject] || 'Chưa cập nhật'}
                </Text>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyIcon}>📅</Text>
              <Text style={styles.emptyTitle}>
                Không có lịch học
              </Text>
              <Text style={styles.emptyText}>
                Ngày {days[selectedDay]} hiện chưa có tiết học nào.
              </Text>
            </View>
          )}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>
            ScheduleApp
          </Text>
          <Text style={styles.footerText}>
            Học tập hiệu quả - Quản lý thời gian thông minh
          </Text>
          <Text style={styles.footerText}>
            © 2026 Nguyễn Đức Dưỡng
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8F9',
  },

  header: {
    backgroundColor: '#00CFC8',
    padding: 25,
    paddingTop: 35,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#FFFFFF',
    letterSpacing: 2,
    marginTop: 7,
  },

  studentBox: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    padding: 16,
    borderRadius: 12,
  },
  studentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263238',
  },
  studentInfo: {
    color: '#829096',
    fontSize: 13,
    marginTop: 5,
  },

  section: {
    marginHorizontal: 15,
    marginTop: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 12,
  },
  hint: {
    color: '#829096',
    fontSize: 12,
    marginBottom: 12,
  },

  classRow: {
    flexDirection: 'row',
    gap: 12,
  },
  classButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 13,
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  activeClass: {
    backgroundColor: '#00BDB7',
    borderColor: '#00BDB7',
  },
  classText: {
    color: '#555555',
    fontWeight: 'bold',
  },
  activeClassText: {
    color: '#FFFFFF',
  },

  infoBox: {
    backgroundColor: '#E2F9F7',
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
    gap: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#356C6B',
  },

  table: {
    borderWidth: 1,
    borderColor: '#777777',
    backgroundColor: '#FFFFFF',
  },
  tableRow: {
    flexDirection: 'row',
  },
  cell: {
    borderWidth: 0.5,
    borderColor: '#777777',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 49,
  },
  periodCell: {
    width: 43,
  },
  dayCell: {
    width: 105,
  },
  headerCell: {
    backgroundColor: '#00D9D9',
    minHeight: 48,
  },
  selectedHeader: {
    backgroundColor: '#008F96',
  },
  headerText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#173D43',
    textAlign: 'center',
  },
  periodBackground: {
    backgroundColor: '#00D9D9',
  },
  periodText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004F55',
  },
  subjectCell: {
    padding: 4,
  },
  subjectText: {
    fontSize: 12,
    color: '#263238',
    textAlign: 'center',
  },

  detailCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderLeftWidth: 5,
    elevation: 2,
  },
  detailTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailPeriod: {
    color: '#00A9A5',
    fontWeight: 'bold',
    fontSize: 12,
  },
  detailTime: {
    color: '#888888',
    fontSize: 12,
  },
  detailSubject: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263238',
    marginTop: 10,
    marginBottom: 8,
  },
  detailInfo: {
    color: '#6D7A80',
    fontSize: 13,
    marginTop: 5,
  },

  emptyBox: {
    backgroundColor: '#FFFFFF',
    padding: 28,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 38,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#263238',
  },
  emptyText: {
    color: '#888888',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 7,
  },

  footer: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 25,
  },
  footerTitle: {
    color: '#00A9A5',
    fontSize: 17,
    fontWeight: 'bold',
  },
  footerText: {
    fontSize: 11,
    color: '#999999',
    marginTop: 6,
  },
});
