import React from 'react'
import UseAuth from '../../Hooks/UseAuth'
import axios from 'axios';

const JobForm = () => {
    const {user} = UseAuth()
    const handleJobSubmit =(event)=>{
        event.preventDefault()
        const form = event.target;
        const formData = new FormData(form);
        const data =Object.fromEntries(formData.entries())
        
        const jobData = {
          title : data.title,
          location :data.location,
          jobType: data.jobType,
          category : data.category,
          applicationDeadline : data.applicationDeadline,
          salaryRange : {
            min: Number(data.min),
            max: Number(data.max),
            currency: data.currency,
          },
          description: data.description,
          company : data.company,
          requirements : data.requirements.split(',').map((item)=> item.trim()),
          responsibilities: data.responsibilities.split(',').map((item)=>item.trim()),
          status: data.status,
          hr_email : data.hr_email,
          hr_name : data.hr_name,
          company_logo: data.company_logo,
        }

          axios.post('http://localhost:3000/job', jobData)
            .then(res => {
              if(res.data.insertedId){
                alert('Job Added Sucessfulyy')
              }
            }).catch(error => {
              console.log(error)
            } );
            
    }

  
  return (
   <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        
        {/* Header Section */}
        <div className="bg-slate-900 p-8 text-white">
          <h2 className="text-3xl font-bold tracking-tight">Post a New Career Opportunity</h2>
          <p className="text-slate-400 mt-2 font-medium">Please provide detailed information for the software engineering role.</p>
        </div>

        <form onSubmit={handleJobSubmit} className="p-8 space-y-8">
          
          {/* Section 1: Job & Company */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800 border-b pb-2">Company & Role</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Job Title</label>
                <input name="title" type="text" placeholder="Software Engineer" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Company Name</label>
                <input name="company" type="text" placeholder="Favorite IT" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Job Category</label>
                <input name="category" type="text" placeholder="Engineering" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Location</label>
                <input name="location" type="text" placeholder="Halishohor, Chittagong" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
              </div>
            </div>
          </div>

          {/* Section 2: Logistics & Salary */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800 border-b pb-2">Logistics & Compensation</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Job Type</label>
                <select name="jobType" className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="Hybrid">Hybrid</option>
                  <option value="Remote">Remote</option>
                  <option value="On-site">On-site</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Job Status</label>
                <select name="status" className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Application Deadline</label>
                <input name="applicationDeadline" type="date" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Min Salary</label>
                <input name="min" type="number" placeholder="40000" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Max Salary</label>
                <input name="max" type="number" placeholder="60000" required className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Currency</label>
                <select name="currency" className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="bdt">BDT</option>
                  <option value="usd">USD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: HR & Branding */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800 border-b pb-2">HR Contact & Branding</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">HR Name</label>
                <input name="hr_name" type="text" placeholder="Farhan Rahman" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">HR Email</label>
                <input name="hr_email" type="email" defaultValue={user.email} placeholder="hr@tech.com" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Logo URL</label>
                <input name="company_logo" type="url" placeholder="https://image-link.com" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>
          </div>

          {/* Section 4: Details */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800 border-b pb-2">Role Requirements & Tasks</h3>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Requirements (Separate with comma)</label>
              <textarea name="requirements" rows="2" placeholder="JavaScript, React, Node.js" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Responsibilities (Separate with comma)</label>
              <textarea name="responsibilities" rows="2" placeholder="Develop software, Code reviews" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Full Job Description</label>
              <textarea name="description" rows="4" placeholder="Describe the role in detail..." className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-slate-900 text-white text-lg font-bold rounded-2xl hover:bg-blue-600 transition-all duration-300 shadow-xl active:scale-95">
            Submit Job Posting
          </button>
        </form>
      </div>
    </div>
  )
}

export default JobForm