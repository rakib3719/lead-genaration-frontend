
import React from 'react'

export default function Sla() {
  return (
<div class="legal-document max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-sm">

  <section class="mb-12">
    <div class="flex items-start mb-6">
      <div class="bg-[#e60459] text-white px-4 py-2 rounded-lg mr-4">
        <h2 class="text-xl font-bold">8. Service Level Agreement</h2>
      </div>
      <div class="border-l-4 border-[#e60459] pl-4 flex-1">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    
          <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div class="flex items-center mb-2">
              <div class="w-8 h-8 bg-[#e60459] rounded-full flex items-center justify-center mr-3">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 class="font-bold text-gray-800">System Uptime</h3>
            </div>
            <p class="text-gray-600 ml-11">Provider guarantees <span class="font-semibold text-[#e60459]">99% availability</span> of lead capture systems, measured monthly.</p>
          </div>


          <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div class="flex items-center mb-2">
              <div class="w-8 h-8 bg-[#e60459] rounded-full flex items-center justify-center mr-3">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 class="font-bold text-gray-800">Lead Delivery</h3>
            </div>
            <p class="text-gray-600 ml-11">Leads delivered within <span class="font-semibold text-[#e60459]">5 minutes</span> of submission, 24/7/365.</p>
          </div>

     
          <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div class="flex items-center mb-2">
              <div class="w-8 h-8 bg-[#e60459] rounded-full flex items-center justify-center mr-3">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 class="font-bold text-gray-800">Quality Standards</h3>
            </div>
            <ul class="text-gray-600 ml-11 list-disc pl-4">
              <li>Minimum <span class="font-semibold text-[#e60459]">85% contactability rate</span> (valid phone/email)</li>
              <li>Maximum <span class="font-semibold text-[#e60459]">2% duplicate leads</span> per month</li>
            </ul>
          </div>

   
          <div class="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div class="flex items-center mb-2">
              <div class="w-8 h-8 bg-[#e60459] rounded-full flex items-center justify-center mr-3">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
              </div>
              <h3 class="font-bold text-gray-800">Reporting</h3>
            </div>
            <ul class="text-gray-600 ml-11 list-disc pl-4">
              <li>Daily lead delivery reports by 9AM PST</li>
              <li>Monthly performance analytics by 5th of month</li>
            </ul>
          </div>
        </div>

        <div class="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 class="font-bold text-blue-800 mb-2">Remedies for SLA Failures:</h4>
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-blue-100">
                <th class="p-2 text-left">Metric</th>
                <th class="p-2 text-left">Threshold</th>
                <th class="p-2 text-left">Credit</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-blue-200">
                <td class="p-2">Uptime</td>
                <td class="p-2">Below 99%</td>
                <td class="p-2">5% monthly fee credit</td>
              </tr>
              <tr class="border-b border-blue-200">
                <td class="p-2">Delivery Time</td>
                <td class="p-2">5 min delay</td>
                <td class="p-2">$5/lead delayed</td>
              </tr>
              <tr>
                <td class="p-2">Contactability</td>
                <td class="p-2">Below 85%</td>
                <td class="p-2">Lead replacement + 10% credit</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>


  <section>
    <div class="flex items-start">
      <div class="bg-[#00a0d2] text-white px-4 py-2 rounded-lg mr-4">
        <h2 class="text-xl font-bold">11. Dispute Resolution</h2>
      </div>
      <div class="border-l-4 border-[#00a0d2] pl-4 flex-1">
        <div class="flow-root">
          <div class="float-left w-16 h-16 mr-4 mt-2">
            <svg class="text-[#00a0d2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
          </div>
          <div class="overflow-hidden">
            <h3 class="font-bold text-gray-800 mb-2">Mediation Requirement</h3>
            <p class="text-gray-600 mb-4">All disputes must first undergo <span class="font-semibold text-[#00a0d2]">15-day mediation</span> through JAMS (Judicial Arbitration and Mediation Services) before initiating legal action.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div class="bg-gray-50 p-3 rounded-lg">
                <h4 class="font-semibold text-[#00a0d2] mb-1">Arbitration</h4>
                <p class="text-sm text-gray-600">Unresolved disputes proceed to binding arbitration in San Luis Obispo County, CA under AAA rules.</p>
              </div>
              <div class="bg-gray-50 p-3 rounded-lg">
                <h4 class="font-semibold text-[#00a0d2] mb-1">Small Claims</h4>
                <p class="text-sm text-gray-600">Claims under $5,000 may be filed in small claims court without mediation.</p>
              </div>
            </div>

            <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
              <div class="flex">
                <div class="flex-shrink-0">
                  <svg class="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <div class="ml-3">
                  <h3 class="text-sm font-medium text-yellow-800">Attorney Fees</h3>
                  <div class="mt-2 text-sm text-yellow-700">
                    <p>Each party bears its own legal fees regardless of outcome, except for claims under $5,000 where prevailing party may recover fees.</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex items-center text-sm text-gray-500 mt-4">
              <svg class="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
              </svg>
              <span>Dispute notifications must be sent via certified mail to legal addresses in Section 10.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>
  )
}
