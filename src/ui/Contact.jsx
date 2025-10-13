import { useState } from 'react'

export default function Contact(){
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectDetails: '',
    location: '',
    timeline: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const generateEmailContent = () => {
    // Get calculator data from localStorage or URL params if available
    const calculatorData = localStorage.getItem('nextultra-calculator-data')
    let calculatorInfo = ''
    
    if (calculatorData) {
      try {
        const data = JSON.parse(calculatorData)
        calculatorInfo = `
CALCULATOR RESULTS:
- Netting Type: ${data.nettingType || 'Not specified'}
- Panel Dimensions: ${data.length || 'N/A'} ${data.unit || 'ft'} x ${data.height || 'N/A'} ${data.unit || 'ft'}
- Area: ${data.areaM2 || 'N/A'} m² (${data.areaFt2 || 'N/A'} ft²)
- Mesh Size: ${data.meshSize || 'N/A'} mm
- Pattern: ${data.pattern || 'N/A'}
- Wind Speed: ${data.windSpeed || 'N/A'} m/s
- Drag Coefficient: ${data.dragCoefficient || 'N/A'}
- Netting Weight: ${data.weight || 'N/A'} kg
- Rope Weight: ${data.ropeWeight || 'N/A'} kg
- Total Weight with Rope: ${data.totalWeightWithRope || 'N/A'} kg
- Estimated Cost: $${data.cost || 'N/A'}
- Border Rope: ${data.ropeMaterial || 'N/A'} ${data.ropeDiameter || 'N/A'}"
`
      } catch (e) {
        calculatorInfo = 'Calculator data not available'
      }
    }

    const emailBody = `Subject: NEXTULTRA Netting Quote Request

Dear Trevor and Ingolf,

I am interested in getting a quote for NEXTULTRA netting products. Please find my project details below:

CONTACT INFORMATION:
Name: ${formData.name}
Email: ${formData.email}
Company: ${formData.company}
Phone: ${formData.phone}

PROJECT DETAILS:
Location: ${formData.location}
Timeline: ${formData.timeline}
Additional Details: ${formData.projectDetails}

${calculatorInfo}

Please provide a detailed quote including:
- Material specifications
- Installation requirements
- Delivery timeline
- Pricing breakdown
- Any additional recommendations

Thank you for your time and I look forward to hearing from you.

Best regards,
${formData.name}`

    return emailBody
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const emailContent = generateEmailContent()
    const emailTo = 'trevor.schiele@badinotti.com,ingolf.goetz_ext@badinotti.com'
    const subject = 'NEXTULTRA Netting Quote Request'
    
    // Create mailto link
    const mailtoLink = `mailto:${emailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailContent)}`
    
    // Open email client
    window.location.href = mailtoLink
    
    // Show success message
    alert('Your email client will open with a pre-filled quote request. Please review and send the email.')
  }

  return (
    <section id="contact" className="card">
      <h2 className="text-2xl font-semibold text-gray-900">Get a Quote</h2>
      <p className="text-gray-600 mt-2 mb-4">
        Fill out the form below and we'll generate a detailed quote request email with your calculator results.
      </p>
      <form className="mt-4 grid md:grid-cols-2 gap-3" onSubmit={handleSubmit}>
        <div>
          <label className="label">Name *</label>
          <input 
            className="input" 
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required 
          />
        </div>
        <div>
          <label className="label">Email *</label>
          <input 
            className="input" 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required 
          />
        </div>
        <div>
          <label className="label">Company</label>
          <input 
            className="input" 
            name="company"
            value={formData.company}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label className="label">Phone</label>
          <input 
            className="input" 
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label className="label">Project Location</label>
          <input 
            className="input" 
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            placeholder="City, State/Province, Country"
          />
        </div>
        <div>
          <label className="label">Timeline</label>
          <input 
            className="input" 
            name="timeline"
            value={formData.timeline}
            onChange={handleInputChange}
            placeholder="e.g., Q2 2024, ASAP, etc."
          />
        </div>
        <div className="md:col-span-2">
          <label className="label">Additional Project Details</label>
          <textarea 
            className="input min-h-28" 
            name="projectDetails"
            value={formData.projectDetails}
            onChange={handleInputChange}
            placeholder="Please provide any additional details about your project, specific requirements, or questions you may have."
          />
        </div>
        <div className="md:col-span-2 flex gap-3 mt-2">
          <button className="btn" type="submit">Generate Quote Request</button>
        </div>
      </form>
    </section>
  )
}
