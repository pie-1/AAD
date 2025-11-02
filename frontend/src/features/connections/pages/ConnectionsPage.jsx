import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';

// Mock data - replace with API later
const mockUsers = [
  {
    id: 1,
    name: 'Ram Bahadur Thapa',
    email: 'rambahadur@example.com',
    department: 'Computer Science',
    semester: '6th Semester',
    studentStatus: 'Regular Student',
    avatar: 'https://eu.ui-avatars.com/api/?name=Ram+Bahadur+Thapa&size=64&background=6565C9&color=fff'
  },
  {
    id: 2,
    name: 'Sita Devi Gurung',
    email: 'sitadevi@example.com',
    department: 'Civil Engineering',
    semester: '4th Semester',
    studentStatus: 'Regular Student',
    avatar: 'https://eu.ui-avatars.com/api/?name=Sita+Devi+Gurung&size=64&background=6565C9&color=fff'
  },
  {
    id: 3,
    name: 'Krishna Shrestha',
    email: 'krishna@example.com',
    department: 'Architecture',
    semester: '8th Semester',
    studentStatus: 'Passout/Alumni',
    avatar: 'https://eu.ui-avatars.com/api/?name=Krishna+Shrestha&size=64&background=6565C9&color=fff'
  },
  {
    id: 4,
    name: 'Maya Tamang',
    email: 'maya@example.com',
    department: 'Mechanical Engineering',
    semester: '2nd Semester',
    studentStatus: 'Regular Student',
    avatar: 'https://eu.ui-avatars.com/api/?name=Maya+Tamang&size=64&background=6565C9&color=fff'
  },
  {
    id: 5,
    name: 'Hari Prasad Magar',
    email: 'hariprasad@example.com',
    department: 'Computer Science',
    semester: '3rd Semester',
    studentStatus: 'Regular Student',
    avatar: 'https://eu.ui-avatars.com/api/?name=Hari+Prasad+Magar&size=64&background=6565C9&color=fff'
  },
  {
    id: 6,
    name: 'Laxmi Kumari Rai',
    email: 'laxmi@example.com',
    department: 'Civil Engineering',
    semester: '7th Semester',
    studentStatus: 'Passout/Alumni',
    avatar: 'https://eu.ui-avatars.com/api/?name=Laxmi+Kumari+Rai&size=64&background=6565C9&color=fff'
  },
  {
    id: 7,
    name: 'Bikram Singh Karki',
    email: 'bikram@example.com',
    department: 'Mechanical Engineering',
    semester: '5th Semester',
    studentStatus: 'Regular Student',
    avatar: 'https://eu.ui-avatars.com/api/?name=Bikram+Singh+Karki&size=64&background=6565C9&color=fff'
  },
  {
    id: 8,
    name: 'Anita Basnet',
    email: 'anita@example.com',
    department: 'Architecture',
    semester: '1st Semester',
    studentStatus: 'Regular Student',
    avatar: 'https://eu.ui-avatars.com/api/?name=Anita+Basnet&size=64&background=6565C9&color=fff'
  }
];

export default function ConnectionsPage() {
  const [users, setUsers] = useState(mockUsers);
  const [filteredUsers, setFilteredUsers] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');

  const { register, setValue, watch, handleSubmit } = useForm({
    defaultValues: {
      departmentFilter: '',
      semesterFilter: '',
      statusFilter: ''
    }
  });

  const departmentFilter = watch('departmentFilter');
  const semesterFilter = watch('semesterFilter');
  const statusFilter = watch('statusFilter');

  // Filter logic
  useEffect(() => {
    let filtered = users;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Department filter
    if (departmentFilter) {
      filtered = filtered.filter(user => user.department === departmentFilter);
    }

    // Semester filter
    if (semesterFilter) {
      filtered = filtered.filter(user => user.semester === semesterFilter);
    }

    // Status filter
    if (statusFilter) {
      filtered = filtered.filter(user => user.studentStatus === statusFilter);
    }

    setFilteredUsers(filtered);
  }, [searchTerm, departmentFilter, semesterFilter, statusFilter, users]);

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('');
    setValue('departmentFilter', '');
    setValue('semesterFilter', '');
    setValue('statusFilter', '');
  };

  // Handle message (mock - replace with API)
  const handleMessage = (userId) => {
    alert(`Messaging user ${userId}...`); // Demo alert
    console.log(`Message clicked for user ${userId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Student <span className="text-purple-500">Connections</span>
          </h1>
          <p className="text-gray-600 text-lg">
            Connect with fellow students and alumni from your college community
          </p>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <form onSubmit={handleSubmit(() => {})}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              {/* Search Input */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {/* Department Select */}
              <select
                {...register('departmentFilter')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Civil Engineering">Civil Engineering</option>
                <option value="Architecture">Architecture</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
              </select>

              {/* Semester Select */}
              <select
                {...register('semesterFilter')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">All Semesters</option>
                <option value="1st Semester">1st Semester</option>
                <option value="2nd Semester">2nd Semester</option>
                <option value="4th Semester">4th Semester</option>
                <option value="6th Semester">6th Semester</option>
                <option value="8th Semester">8th Semester</option>
              </select>

              {/* Status Select */}
              <select
                {...register('statusFilter')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">All Status</option>
                <option value="Regular Student">Regular Student</option>
                <option value="Passout/Alumni">Passout/Alumni</option>
              </select>
            </div>

            {/* Results & Clear Button */}
            <div className="flex justify-between items-center">
              <p className="text-gray-600">
                Showing {filteredUsers.length} of {users.length} students
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-2 text-purple-500 hover:text-purple-600 font-medium"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear Filters
              </button>
            </div>
          </form>
        </div>

        {/* Users Grid */}
        {filteredUsers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredUsers.map(user => (
              <div key={user.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="flex flex-col items-center text-center">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-16 h-16 rounded-full mb-4 object-cover"
                  />
                  <h3 className="font-semibold text-lg text-gray-800 mb-1">{user.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{user.email}</p>

                  <div className="w-full space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Department:</span>
                      <span className="font-medium">{user.department}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Semester:</span>
                      <span className="font-medium">{user.semester}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        user.studentStatus === 'Regular Student'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user.studentStatus}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleMessage(user.id)}
                    className="w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors font-medium"
                  >
                    Message
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No students found</h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
