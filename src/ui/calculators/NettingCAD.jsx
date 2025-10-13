import { useState, useEffect, useRef } from 'react'

export default function NettingCAD({ length, height, unit = 'm', ropeMaterial = 'polyester', ropeDiameter = '5/16', pattern = 'square', meshSize = 89 }) {
  const [dimensions, setDimensions] = useState({ width: 600, height: 400 })
  const [isCopying, setIsCopying] = useState(false)
  const svgRef = useRef(null)
  
  useEffect(() => {
    // Convert to display units and scale for visualization
    const displayLength = unit === 'ft' ? length * 3.28084 : length
    const displayHeight = unit === 'ft' ? height * 3.28084 : height
    
    // Scale factor: 1 unit = 40 pixels (larger for better visibility)
    const scale = 40
    const maxWidth = 800
    const maxHeight = 600
    
    let scaledWidth = displayLength * scale
    let scaledHeight = displayHeight * scale
    
    // Maintain aspect ratio if too large
    if (scaledWidth > maxWidth || scaledHeight > maxHeight) {
      const widthRatio = maxWidth / scaledWidth
      const heightRatio = maxHeight / scaledHeight
      const ratio = Math.min(widthRatio, heightRatio)
      scaledWidth *= ratio
      scaledHeight *= ratio
    }
    
    setDimensions({ 
      width: Math.max(scaledWidth, 200), 
      height: Math.max(scaledHeight, 160) 
    })
  }, [length, height, unit])

  // Rope properties
  const ropeColors = {
    polyester: '#000000', // Black
    hmpe: '#000000'       // Black
  }
  
  const ropeThickness = {
    '1/4': 3,
    '5/16': 4,
    '3/8': 5
  }

  const postWidth = 12
  const postHeight = dimensions.height + 30
  const ropeThicknessPx = ropeThickness[ropeDiameter]
  const totalWidth = dimensions.width + (postWidth * 2) + 60
  const totalHeight = postHeight + 80

  const copyAsImage = async () => {
    if (!svgRef.current) return
    
    setIsCopying(true)
    try {
      // Get the SVG element
      const svgElement = svgRef.current
      
      // Create a canvas to render the SVG
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      
      // Set canvas size
      canvas.width = Math.min(totalWidth, 900)
      canvas.height = Math.min(totalHeight, 700)
      
      // Create an image from the SVG
      const svgData = new XMLSerializer().serializeToString(svgElement)
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
      const svgUrl = URL.createObjectURL(svgBlob)
      
      const img = new Image()
      img.onload = async () => {
        // Draw the image on canvas
        ctx.fillStyle = '#f9fafb' // Light gray background
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0)
        
        // Convert canvas to blob
        canvas.toBlob(async (blob) => {
          if (blob) {
            try {
              // Copy to clipboard
              await navigator.clipboard.write([
                new ClipboardItem({
                  'image/png': blob
                })
              ])
              
              // Show success message
              const button = document.querySelector('[data-copy-button]')
              if (button) {
                button.innerHTML = 'Copied!'
                button.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
                
                setTimeout(() => {
                  button.innerHTML = `
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy as Image
                  `
                  button.style.background = ''
                }, 2000)
              }
            } catch (err) {
              console.error('Failed to copy image:', err)
              alert('Failed to copy image. Please try again.')
            }
          }
          
          // Clean up
          URL.revokeObjectURL(svgUrl)
          setIsCopying(false)
        }, 'image/png')
      }
      
      img.onerror = () => {
        URL.revokeObjectURL(svgUrl)
        setIsCopying(false)
        alert('Failed to generate image. Please try again.')
      }
      
      img.src = svgUrl
    } catch (error) {
      console.error('Error copying image:', error)
      setIsCopying(false)
      alert('Failed to copy image. Please try again.')
    }
  }

  return (
    <div className="mt-6 p-6 bg-white rounded-xl border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-lg font-medium text-gray-900">2D CAD Visualization</h4>
        <button
          data-copy-button
          onClick={copyAsImage}
          disabled={isCopying}
          className="btn disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isCopying ? (
            <>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Copying...
            </>
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy as Image
            </>
          )}
        </button>
      </div>
      
      <div className="flex justify-center">
        <svg 
          ref={svgRef}
          width={Math.min(totalWidth, 900)} 
          height={Math.min(totalHeight, 700)} 
          viewBox={`0 0 ${totalWidth} ${totalHeight}`}
          className="border border-gray-300 rounded bg-gray-50 shadow-lg"
        >
          {/* Ground line */}
          <line 
            x1={0} 
            y1={totalHeight - 40} 
            x2={totalWidth} 
            y2={totalHeight - 40} 
            stroke="#000000" 
            strokeWidth="2"
          />
          
          {/* Left post */}
          <rect 
            x={20} 
            y={totalHeight - postHeight - 40} 
            width={postWidth} 
            height={postHeight} 
            fill="#000000" 
            stroke="#000000" 
            strokeWidth="1"
          />
          
          {/* Right post */}
          <rect 
            x={totalWidth - 20 - postWidth} 
            y={totalHeight - postHeight - 40} 
            width={postWidth} 
            height={postHeight} 
            fill="#000000" 
            stroke="#000000" 
            strokeWidth="1"
          />
          
          {/* Border rope around netting panel */}
          <rect 
            x={20 + postWidth + 10 - ropeThicknessPx/2} 
            y={totalHeight - dimensions.height - 40 - ropeThicknessPx/2} 
            width={dimensions.width + ropeThicknessPx} 
            height={dimensions.height + ropeThicknessPx} 
            fill="none" 
            stroke={ropeColors[ropeMaterial]} 
            strokeWidth={ropeThicknessPx}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Netting panel */}
          <rect 
            x={20 + postWidth + 10} 
            y={totalHeight - dimensions.height - 40} 
            width={dimensions.width} 
            height={dimensions.height} 
            fill="none" 
            stroke="#000000" 
            strokeWidth="2"
            strokeDasharray="4,4"
          />
          
          {/* Square mesh pattern - scaled based on actual mesh size */}
          {(() => {
            // Calculate spacing based on actual mesh size
            // Convert mesh size from mm to pixels using the scale factor
            const scale = 40 // 1 ft = 40px
            const meshSizeInPixels = (meshSize / 1000) * scale // Convert mm to pixels
            const spacing = Math.max(meshSizeInPixels, 5) // Minimum 5px spacing for visibility
            
            const lines = []
            
            // Vertical lines
            for (let i = 0; i <= Math.floor(dimensions.width / spacing); i++) {
              lines.push(
                <line
                  key={`v-${i}`}
                  x1={20 + postWidth + 10 + (i * spacing)}
                  y1={totalHeight - dimensions.height - 40}
                  x2={20 + postWidth + 10 + (i * spacing)}
                  y2={totalHeight - 40}
                  stroke="#000000"
                  strokeWidth="0.5"
                  opacity="0.6"
                />
              )
            }
            
            // Horizontal lines
            for (let i = 0; i <= Math.floor(dimensions.height / spacing); i++) {
              lines.push(
                <line
                  key={`h-${i}`}
                  x1={20 + postWidth + 10}
                  y1={totalHeight - dimensions.height - 40 + (i * spacing)}
                  x2={20 + postWidth + 10 + dimensions.width}
                  y2={totalHeight - dimensions.height - 40 + (i * spacing)}
                  stroke="#000000"
                  strokeWidth="0.5"
                  opacity="0.6"
                />
              )
            }
            
            return lines
          })()}
          
          {/* Dimension lines and labels */}
          {/* Width dimension */}
          <line 
            x1={20 + postWidth + 10} 
            y1={totalHeight - 25} 
            x2={20 + postWidth + 10 + dimensions.width} 
            y2={totalHeight - 25} 
            stroke="#000000" 
            strokeWidth="1"
          />
          <line 
            x1={20 + postWidth + 10} 
            y1={totalHeight - 30} 
            x2={20 + postWidth + 10} 
            y2={totalHeight - 20} 
            stroke="#000000" 
            strokeWidth="1"
          />
          <line 
            x1={20 + postWidth + 10 + dimensions.width} 
            y1={totalHeight - 30} 
            x2={20 + postWidth + 10 + dimensions.width} 
            y2={totalHeight - 20} 
            stroke="#000000" 
            strokeWidth="1"
          />
          <text 
            x={20 + postWidth + 10 + dimensions.width / 2} 
            y={totalHeight - 12} 
            textAnchor="middle" 
            fill="#000000" 
            fontSize="10"
            className="font-mono"
          >
            {length.toFixed(1)} {unit}
          </text>
          
          {/* Height dimension */}
          <line 
            x1={10} 
            y1={totalHeight - dimensions.height - 40} 
            x2={10} 
            y2={totalHeight - 40} 
            stroke="#000000" 
            strokeWidth="1"
          />
          <line 
            x1={5} 
            y1={totalHeight - dimensions.height - 40} 
            x2={15} 
            y2={totalHeight - dimensions.height - 40} 
            stroke="#000000" 
            strokeWidth="1"
          />
          <line 
            x1={5} 
            y1={totalHeight - 40} 
            x2={15} 
            y2={totalHeight - 40} 
            stroke="#000000" 
            strokeWidth="1"
          />
          <text 
            x={12} 
            y={totalHeight - dimensions.height / 2 - 40} 
            textAnchor="middle" 
            fill="#000000" 
            fontSize="10"
            className="font-mono"
            transform={`rotate(-90, 12, ${totalHeight - dimensions.height / 2 - 40})`}
          >
            {height.toFixed(1)} {unit}
          </text>
          
          {/* Labels */}
          <text 
            x={20 + postWidth / 2} 
            y={totalHeight - postHeight - 55} 
            textAnchor="middle" 
            fill="#000000" 
            fontSize="10"
            className="font-medium"
          >
            Post
          </text>
          <text 
            x={20 + postWidth + 10 + dimensions.width / 2} 
            y={totalHeight - dimensions.height - 55} 
            textAnchor="middle" 
            fill="#000000" 
            fontSize="10"
            className="font-medium"
          >
            HMPE Netting
          </text>
          <text 
            x={20 + postWidth + 10 + dimensions.width / 2} 
            y={totalHeight - dimensions.height - 70} 
            textAnchor="middle" 
            fill="#000000" 
            fontSize="9"
            className="font-medium"
          >
            {ropeMaterial.charAt(0).toUpperCase() + ropeMaterial.slice(1)} Border Rope ({ropeDiameter}")
          </text>
        </svg>
      </div>
      
      <div className="mt-4 text-sm text-gray-600 space-y-2">
        <div className="flex justify-between">
          <span>Scale: 1 {unit} = 40px</span>
          <span>Posts: 12" diameter</span>
        </div>
        <div className="flex justify-between">
          <span>Border Rope: {ropeMaterial.charAt(0).toUpperCase() + ropeMaterial.slice(1)} {ropeDiameter}"</span>
          <span>Color: Black</span>
        </div>
        <div className="text-center text-gray-500">
          Typical installation for golf range or baseball stadium
        </div>
      </div>
    </div>
  )
}
