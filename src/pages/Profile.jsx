import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Heart,
  MapPinned,
  Pencil,
  LockKeyhole,
  LogOut,
  CalendarDays,
  ChevronRight,
  X,
  Save,
  Eye,
  EyeOff,
  KeyRound,
} from "lucide-react";

import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("sipzone-user");

    if (!savedUser) {
      return null;
    }

    try {
      return JSON.parse(savedUser);
    } catch (error) {
      console.error("Invalid user data:", error);
      return null;
    }
  });

  /* =========================
     EDIT PROFILE STATES
  ========================= */

  const [showEditModal, setShowEditModal] = useState(false);

  const [editForm, setEditForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

  const [updateMessage, setUpdateMessage] = useState("");
  const [updating, setUpdating] = useState(false);

  /* =========================
     PASSWORD STATES
  ========================= */

  const [showPasswordModal, setShowPasswordModal] =
    useState(false);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordMessage, setPasswordMessage] =
    useState("");

  const [changingPassword, setChangingPassword] =
    useState(false);

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  /* =========================
     LOGOUT
  ========================= */

  const handleLogout = () => {
    localStorage.removeItem("sipzone-token");
    localStorage.removeItem("sipzone-user");

    setUser(null);

    navigate("/login");
  };

  /* =========================
     OPEN EDIT PROFILE
  ========================= */

  const openEditProfile = () => {
    setEditForm({
      name: user?.name || "",
      phone: user?.phone || "",
      address: user?.address || "",
    });

    setUpdateMessage("");
    setShowEditModal(true);
  };

  /* =========================
     EDIT PROFILE INPUT
  ========================= */

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  /* =========================
     UPDATE PROFILE
  ========================= */

  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("sipzone-token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (!editForm.name.trim()) {
      setUpdateMessage("Name is required.");
      return;
    }

    try {
      setUpdating(true);
      setUpdateMessage("");

      const response = await fetch(
        "http://localhost:5000/api/auth/profile",
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            name: editForm.name,
            phone: editForm.phone,
            address: editForm.address,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setUpdateMessage(
          data.message || "Profile update failed."
        );

        return;
      }

      setUser(data.user);

      localStorage.setItem(
        "sipzone-user",
        JSON.stringify(data.user)
      );

      setUpdateMessage(
        "Profile updated successfully!"
      );

      setTimeout(() => {
        setShowEditModal(false);
        setUpdateMessage("");
      }, 800);
    } catch (error) {
      console.error(
        "Profile Update Error:",
        error
      );

      setUpdateMessage(
        "Unable to connect to server."
      );
    } finally {
      setUpdating(false);
    }
  };

  /* =========================
     PASSWORD INPUT
  ========================= */

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  /* =========================
     CHANGE PASSWORD
  ========================= */

  const handleChangePassword = async (e) => {
    e.preventDefault();

    setPasswordMessage("");

    if (
      !passwordForm.currentPassword ||
      !passwordForm.newPassword ||
      !passwordForm.confirmPassword
    ) {
      setPasswordMessage(
        "Please fill all password fields."
      );
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setPasswordMessage(
        "New password must be at least 6 characters."
      );
      return;
    }

    if (
      passwordForm.newPassword !==
      passwordForm.confirmPassword
    ) {
      setPasswordMessage(
        "New passwords do not match."
      );
      return;
    }

    const token = localStorage.getItem("sipzone-token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setChangingPassword(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/change-password",
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            currentPassword:
              passwordForm.currentPassword,

            newPassword:
              passwordForm.newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setPasswordMessage(
          data.message || "Password update failed."
        );

        return;
      }

      setPasswordMessage(
        "Password changed successfully!"
      );

      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        setShowPasswordModal(false);
        setPasswordMessage("");
      }, 900);
    } catch (error) {
      console.error(
        "Change Password Error:",
        error
      );

      setPasswordMessage(
        "Unable to connect to server."
      );
    } finally {
      setChangingPassword(false);
    }
  };

  /* =========================
     NOT LOGGED IN
  ========================= */

  if (!user) {
    return (
      <div className="profilePage">
        <Navbar />

        <div className="profileLoginRequired">
          <User size={45} />

          <h2>Please Login First</h2>

          <p>
            Login to view your SipZone profile and orders.
          </p>

          <button
            onClick={() => navigate("/login")}
          >
            Go to Login
          </button>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="profilePage">
      <Navbar />

      {/* =========================
          HERO
      ========================= */}

      <section className="profileHero">
        <p className="profileTag">
          MY SIPZONE ACCOUNT
        </p>

        <h1>
          Welcome Back,{" "}
          <span>{user.name}</span>
        </h1>

        <p>
          Manage your account, orders, favourites and delivery information.
        </p>
      </section>

      {/* =========================
          DASHBOARD
      ========================= */}

      <section className="profileDashboard">

        {/* SIDEBAR */}

        <aside className="profileSidebar">
          <div className="profileAvatarLarge">
            <User size={42} />
          </div>

          <h2>{user.name}</h2>

          <p>{user.email}</p>

          <span className="profileRoleBadge">
            {user.role || "customer"}
          </span>

          <div className="profileSideDivider"></div>

          <button className="profileSideButton active">
            <User size={18} />
            Profile Overview
          </button>

          <button className="profileSideButton">
            <Package size={18} />
            My Orders
          </button>

          <button className="profileSideButton">
            <Heart size={18} />
            Favourites
          </button>

          <button className="profileSideButton">
            <MapPinned size={18} />
            Saved Addresses
          </button>

          <button
            className="profileSideButton"
            onClick={() => {
              setPasswordMessage("");

              setPasswordForm({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
              });

              setShowPasswordModal(true);
            }}
          >
            <LockKeyhole size={18} />
            Security
          </button>

          <button
            className="profileSideButton logoutProfileBtn"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>
        </aside>

        {/* =========================
            RIGHT CONTENT
        ========================= */}

        <div className="profileContent">

          {/* STATS */}

          <div className="profileStatsGrid">

            <div className="profileStatCard">
              <div className="profileStatIcon">
                <Package size={23} />
              </div>

              <div>
                <strong>0</strong>
                <span>Total Orders</span>
              </div>

              <ChevronRight size={18} />
            </div>

            <div className="profileStatCard">
              <div className="profileStatIcon">
                <Heart size={23} />
              </div>

              <div>
                <strong>0</strong>
                <span>Favourites</span>
              </div>

              <ChevronRight size={18} />
            </div>

            <div className="profileStatCard">
              <div className="profileStatIcon">
                <MapPinned size={23} />
              </div>

              <div>
                <strong>
                  {user.address ? 1 : 0}
                </strong>

                <span>Addresses</span>
              </div>

              <ChevronRight size={18} />
            </div>

          </div>

          {/* =========================
              PERSONAL INFORMATION
          ========================= */}

          <div className="profileSectionCard">

            <div className="profileSectionHeader">
              <div>
                <p>PERSONAL INFORMATION</p>

                <h2>Account Details</h2>
              </div>

              <button
                className="profileEditBtn"
                onClick={openEditProfile}
              >
                <Pencil size={16} />
                Edit Profile
              </button>
            </div>

            <div className="profileInfoGrid">

              <div className="profileInfoItem">
                <div className="profileInfoIcon">
                  <User size={20} />
                </div>

                <div>
                  <span>Full Name</span>
                  <strong>{user.name}</strong>
                </div>
              </div>

              <div className="profileInfoItem">
                <div className="profileInfoIcon">
                  <Mail size={20} />
                </div>

                <div>
                  <span>Email Address</span>
                  <strong>{user.email}</strong>
                </div>
              </div>

              <div className="profileInfoItem">
                <div className="profileInfoIcon">
                  <Phone size={20} />
                </div>

                <div>
                  <span>Phone Number</span>

                  <strong>
                    {user.phone ||
                      "Not added yet"}
                  </strong>
                </div>
              </div>

              <div className="profileInfoItem">
                <div className="profileInfoIcon">
                  <MapPin size={20} />
                </div>

                <div>
                  <span>Delivery Address</span>

                  <strong>
                    {user.address ||
                      "Not added yet"}
                  </strong>
                </div>
              </div>

              <div className="profileInfoItem">
                <div className="profileInfoIcon">
                  <CalendarDays size={20} />
                </div>

                <div>
                  <span>Member Since</span>

                  <strong>
                    {user.createdAt
                      ? new Date(
                          user.createdAt
                        ).getFullYear()
                      : "2026"}
                  </strong>
                </div>
              </div>

            </div>
          </div>

          {/* =========================
              RECENT ORDERS
          ========================= */}

          <div className="profileSectionCard">

            <div className="profileSectionHeader">
              <div>
                <p>ORDER HISTORY</p>
                <h2>Recent Orders</h2>
              </div>

              <button className="viewAllBtn">
                View All
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="emptyOrders">

              <div className="emptyOrdersIcon">
                <Package size={30} />
              </div>

              <h3>No Orders Yet</h3>

              <p>
                Your recent SipZone orders will appear here.
              </p>

              <button
                onClick={() =>
                  navigate("/menu")
                }
              >
                Explore Menu
              </button>

            </div>
          </div>

          {/* =========================
              SECURITY
          ========================= */}

          <div className="profileSectionCard securityCard">

            <div className="profileSectionHeader">
              <div>
                <p>SECURITY</p>
                <h2>Password & Security</h2>
              </div>
            </div>

            <div className="securityContent">

              <div className="securityIcon">
                <LockKeyhole size={25} />
              </div>

              <div>
                <h3>Change Password</h3>

                <p>
                  Keep your SipZone account secure by updating your password.
                </p>
              </div>

              <button
                className="changePasswordBtn"
                onClick={() => {
                  setPasswordMessage("");

                  setPasswordForm({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                  });

                  setShowPasswordModal(true);
                }}
              >
                Change Password
              </button>

            </div>
          </div>

        </div>
      </section>

      {/* =====================================================
          EDIT PROFILE MODAL
      ===================================================== */}

      {showEditModal && (
        <div className="editProfileOverlay">

          <div className="editProfileModal">

            <div className="editModalHeader">
              <div>
                <p>UPDATE ACCOUNT</p>
                <h2>Edit Profile</h2>
              </div>

              <button
                className="closeEditModal"
                onClick={() =>
                  setShowEditModal(false)
                }
              >
                <X size={21} />
              </button>
            </div>

            <form
              onSubmit={handleProfileUpdate}
            >

              <div className="editInputGroup">
                <label>Full Name</label>

                <div className="editInputWrap">
                  <User size={18} />

                  <input
                    type="text"
                    name="name"
                    value={editForm.name}
                    onChange={handleEditChange}
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div className="editInputGroup">
                <label>Email Address</label>

                <div className="editInputWrap disabledInput">
                  <Mail size={18} />

                  <input
                    type="email"
                    value={user.email}
                    disabled
                  />
                </div>

                <small>
                  Email cannot be changed here.
                </small>
              </div>

              <div className="editInputGroup">
                <label>Phone Number</label>

                <div className="editInputWrap">
                  <Phone size={18} />

                  <input
                    type="tel"
                    name="phone"
                    value={editForm.phone}
                    onChange={handleEditChange}
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="editInputGroup">
                <label>
                  Delivery Address
                </label>

                <div className="editTextareaWrap">
                  <MapPin size={18} />

                  <textarea
                    name="address"
                    value={editForm.address}
                    onChange={handleEditChange}
                    placeholder="Enter delivery address"
                    rows="4"
                  />
                </div>
              </div>

              {updateMessage && (
                <p className="profileUpdateMessage">
                  {updateMessage}
                </p>
              )}

              <div className="editModalActions">

                <button
                  type="button"
                  className="cancelEditBtn"
                  onClick={() =>
                    setShowEditModal(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="saveProfileBtn"
                  disabled={updating}
                >
                  <Save size={17} />

                  {updating
                    ? "Saving..."
                    : "Save Changes"}
                </button>

              </div>

            </form>
          </div>

        </div>
      )}

      {/* =====================================================
          CHANGE PASSWORD MODAL
      ===================================================== */}

      {showPasswordModal && (
        <div className="editProfileOverlay">

          <div className="editProfileModal">

            <div className="editModalHeader">
              <div>
                <p>ACCOUNT SECURITY</p>
                <h2>Change Password</h2>
              </div>

              <button
                className="closeEditModal"
                onClick={() =>
                  setShowPasswordModal(false)
                }
              >
                <X size={21} />
              </button>
            </div>

            <form
              onSubmit={handleChangePassword}
            >

              {/* CURRENT PASSWORD */}

              <div className="editInputGroup">
                <label>
                  Current Password
                </label>

                <div className="passwordInputWrap">
                  <KeyRound size={18} />

                  <input
                    type={
                      showCurrentPassword
                        ? "text"
                        : "password"
                    }
                    name="currentPassword"
                    value={
                      passwordForm.currentPassword
                    }
                    onChange={
                      handlePasswordChange
                    }
                    placeholder="Enter current password"
                  />

                  <button
                    type="button"
                    className="passwordEyeBtn"
                    onClick={() =>
                      setShowCurrentPassword(
                        (current) => !current
                      )
                    }
                  >
                    {showCurrentPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* NEW PASSWORD */}

              <div className="editInputGroup">
                <label>
                  New Password
                </label>

                <div className="passwordInputWrap">
                  <KeyRound size={18} />

                  <input
                    type={
                      showNewPassword
                        ? "text"
                        : "password"
                    }
                    name="newPassword"
                    value={
                      passwordForm.newPassword
                    }
                    onChange={
                      handlePasswordChange
                    }
                    placeholder="Enter new password"
                  />

                  <button
                    type="button"
                    className="passwordEyeBtn"
                    onClick={() =>
                      setShowNewPassword(
                        (current) => !current
                      )
                    }
                  >
                    {showNewPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}

              <div className="editInputGroup">
                <label>
                  Confirm New Password
                </label>

                <div className="passwordInputWrap">
                  <KeyRound size={18} />

                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    name="confirmPassword"
                    value={
                      passwordForm.confirmPassword
                    }
                    onChange={
                      handlePasswordChange
                    }
                    placeholder="Confirm new password"
                  />

                  <button
                    type="button"
                    className="passwordEyeBtn"
                    onClick={() =>
                      setShowConfirmPassword(
                        (current) => !current
                      )
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {passwordMessage && (
                <p className="profileUpdateMessage">
                  {passwordMessage}
                </p>
              )}

              <div className="editModalActions">

                <button
                  type="button"
                  className="cancelEditBtn"
                  onClick={() =>
                    setShowPasswordModal(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="saveProfileBtn"
                  disabled={changingPassword}
                >
                  <Save size={17} />

                  {changingPassword
                    ? "Updating..."
                    : "Update Password"}
                </button>

              </div>

            </form>
          </div>

        </div>
      )}

      <Footer />
    </div>
  );
}

export default Profile;