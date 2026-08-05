type SettingsField =
  | { label: string; value: string; type: 'text' | 'number' }
  | { label: string; value: boolean; type: 'toggle' }
  | { label: string; value: string; type: 'select'; options: string[] }

interface SettingsSection {
  title: string
  fields: SettingsField[]
}

export default function Settings() {
  const sections: SettingsSection[] = [
    {
      title: 'General',
      fields: [
        { label: 'Game Title', value: 'HarvestWorld', type: 'text' },
        { label: 'Default Starting Money', value: '500', type: 'number' },
        { label: 'Maintenance Mode', value: false, type: 'toggle' },
      ]
    },
    {
      title: 'Notifications',
      fields: [
        { label: 'Notify on data update failure', value: true, type: 'toggle' },
        { label: 'Daily administration report', value: false, type: 'toggle' },
      ]
    },
  ]

  return (
    <div className="space-y-8 max-w-[720px]">
      <div>
        <h1 className="text-[22px] font-semibold text-[#111827] tracking-[-0.3px]">Settings</h1>
        <p className="text-[14px] text-[#6B7280] mt-1">Configure global game and admin panel settings.</p>
      </div>

      {sections.map((section, si) => (
        <div key={si} className="bg-white rounded-[14px] border border-[#E5E7EB] shadow-[0_1px_3px_rgba(0,0,0,0.06)] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#F3F4F6]">
            <p className="text-[14px] font-semibold text-[#111827]">{section.title}</p>
          </div>
          <div className="divide-y divide-[#F9FAFB]">
            {section.fields.map((field, fi) => (
              <div key={fi} className="flex items-center justify-between px-6 py-4">
                <label className="text-[13px] font-medium text-[#374151]">{field.label}</label>
                {field.type === 'toggle' ? (
                  <button className={`relative w-10 h-5 rounded-full transition-colors cursor-pointer ${field.value ? 'bg-[#2563EB]' : 'bg-[#D1D5DB]'}`}>
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${field.value ? 'left-5' : 'left-0.5'}`} />
                  </button>
                ) : field.type === 'select' ? (
                  <select className="h-8 px-3 text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none cursor-pointer focus:border-[#2563EB] transition-colors">
                    {field.options?.map(o => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input
                    type={field.type}
                    defaultValue={field.value as string}
                    className="h-8 w-[160px] px-3 text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] outline-none focus:border-[#2563EB] transition-colors text-right"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="flex items-center gap-3">
        <button className="h-9 px-5 bg-[#111827] text-white text-[13px] font-medium rounded-[9px] hover:bg-[#1F2937] transition-colors cursor-pointer">
          Save Changes
        </button>
        <button className="h-9 px-5 bg-white text-[#374151] text-[13px] font-medium rounded-[9px] border border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors cursor-pointer">
          Discard
        </button>
      </div>
    </div>
  )
}
