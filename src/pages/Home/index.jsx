import React, { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { StudentForm } from "@/components/StudentForm";
import { StudentList } from "@/components/StudentList";
import { StatisticsSection } from "@/components/StatisticsSection";
import { SearchSection } from "@/components/SearchSection";

export const Home = () => {

  //useState quản lý isDarkMode, mặc định lấy từ localStorage
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedMode = localStorage.getItem("darkMode");
    return savedMode ? savedMode === "true" : false;
  });
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // Lưu chế độ sáng/tối vào localStorage
    localStorage.setItem("darkMode", !isDarkMode);
  };
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);
  // Ghi nhớ chế độ sáng/tối
  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode) {
      setIsDarkMode(savedMode === "true");
    }
  }, []);
  // tạo state lưu việc quản lý lớp học bao gồm địa chỉ, giới tính, ngày sinh,họ tên
  const [classList, setClassList] = React.useState(() => {
    const savedClass = localStorage.getItem("classList");
    return savedClass ? JSON.parse(savedClass) : [];
  });

  const addClass = (student) => {
    const newClass = {
      id: Date.now(),
      ...student,
    };

    const updatedClassList = [...classList, newClass];
    setClassList(updatedClassList);
    localStorage.setItem("classList", JSON.stringify(updatedClassList));
  };
  // tạo state input chịu trách nhiệm nhận input từ người dùng
  const [fullname, setFullname] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [gender, setGender] = React.useState("Male");
  const [dateofbirth, setDateofbirth] = React.useState("");
  // tạo state cho id student
  const [editingStudent, setEditingStudent] = React.useState(null);
  // tạo hàm đổ dữ liệu vào form
  const fillForm = (student) => {
    setFullname(student.fullname);
    setAddress(student.address);
    setGender(student.gender);
    setDateofbirth(student.dateofbirth);
    setEditingStudent(student.id);
  };
  // tạo hàm edit
  const handleEditClass = (student) => {
    const updatedClassList = classList.map((s) =>
      s.id === editingStudent
        ? {
            ...s,
            fullname: student.fullname,
            address: student.address,
            gender: student.gender,
            dateofbirth: student.dateofbirth,
          }
        : s,
    );
    setClassList(updatedClassList);
    localStorage.setItem("classList", JSON.stringify(updatedClassList));
    setEditingStudent(null);
  };
  // lấy local storage sau khi xóa student
  const handleDeleteClass = (id) => {
    const updatedClassList = classList.filter((s) => s.id !== id);
    setClassList(updatedClassList);
    localStorage.setItem("classList", JSON.stringify(updatedClassList));
  };
  // lấy classList.length từ local storage hiện thị tổng số, nam, nữ trong phần thống kê
  const totalStudents = classList.length;
  const maleStudents = classList.filter((s) => s.gender === "Male").length;
  const femaleStudents = classList.filter((s) => s.gender === "Female").length;
  // State để lưu từ khóa người dùng đang nhập
  const [searchTerm, setSearchTerm] = React.useState("");
  // Lọc danh sách học sinh theo tên hoặc địa chỉ
  const filteredClassList = classList.filter((student) => {
    const keyword = searchTerm.trim().toLowerCase();

    // Nếu chưa nhập gì thì hiển thị toàn bộ danh sách
    if (!keyword) return true;

    // Kiểm tra tên hoặc địa chỉ có chứa từ khóa không
    return (
      student.fullname?.toLowerCase().includes(keyword) ||
      student.address?.toLowerCase().includes(keyword)
    );
  });
  // Dùng danh sách đã lọc để render ra giao diện
  <StudentList
    classList={filteredClassList}
    fillForm={fillForm}
    handleDeleteClass={handleDeleteClass}
  />;

  // Truyền state tìm kiếm xuống component ô input
  <SearchSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />;

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0a] transition-colors duration-300 font-sans selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <StatisticsSection
          totalStudents={totalStudents}
          maleStudents={maleStudents}
          femaleStudents={femaleStudents}
        />
        <SearchSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
          <StudentForm
            addClass={addClass}
            fullname={fullname}
            setFullname={setFullname}
            address={address}
            setAddress={setAddress}
            gender={gender}
            setGender={setGender}
            dateofbirth={dateofbirth}
            setDateofbirth={setDateofbirth}
            editingStudent={editingStudent}
            setEditingStudent={setEditingStudent}
            handleEditClass={handleEditClass}
          />
          <StudentList
            classList={classList}
            setClassList={setClassList}
            fillForm={fillForm}
            handleDeleteClass={handleDeleteClass}
            filteredClassList={filteredClassList}
          />
        </div>
      </div>
    </div>
  );
};
