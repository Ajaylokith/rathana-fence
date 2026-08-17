import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiFileText, FiMapPin, FiSend, FiShield, FiUploadCloud } from 'react-icons/fi';
import {
  Button,
  PageHeader,
  PageShell,
  Section,
  SelectInput,
  TextArea,
  TextInput,
} from '../../../components/common/PageShell';
import { useEnquiryStore } from '../../../store/useEnquiryStore';
import { useTranslation } from '../../../store/languageStore';

const fenceTypes = [
  { value: 'chain-link', label: 'Chain-link' },
  { value: 'boundary', label: 'Boundary wall fence' },
  { value: 'security', label: 'Security fence' },
  { value: 'agricultural', label: 'Agricultural fence' },
  { value: 'metal', label: 'Metal fence' },
  { value: 'wooden', label: 'Wooden fence' },
];

export default function CreateEnquiryPage() {
  const { t } = useTranslation();
  const { createEnquiry } = useEnquiryStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [formData, setFormData] = useState({
    propertyType: 'residential',
    landSize: '',
    landSizeUnit: 'sqft',
    securityRequirement: 'medium',
    budgetMin: '',
    budgetMax: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    preferredContactMethod: 'phone',
    description: '',
    fenceTypes: ['chain-link'],
  });

  const handleChange = (e) => {
    setFormData((current) => ({ ...current, [e.target.name]: e.target.value }));
  };

  const handleFenceType = (value) => {
    setFormData((current) => {
      const exists = current.fenceTypes.includes(value);
      return {
        ...current,
        fenceTypes: exists
          ? current.fenceTypes.filter((item) => item !== value)
          : [...current.fenceTypes, value],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await createEnquiry({
        propertyType: formData.propertyType,
        landSize: {
          value: Number(formData.landSize || 0),
          unit: formData.landSizeUnit,
        },
        securityRequirement: formData.securityRequirement,
        budget: {
          min: Number(formData.budgetMin || 0),
          max: Number(formData.budgetMax || 0),
        },
        description: formData.description,
        fenceTypes: formData.fenceTypes,
        location: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
        },
        preferredContactMethod: formData.preferredContactMethod,
        propertyImages: selectedFiles.map((file) => file.name),
      });

      // Show appropriate success message based on email delivery status
      const emailStatus = result?.emailStatus;
      if (emailStatus?.confirmationSent) {
        toast.success(
          'Your enquiry has been submitted successfully. A confirmation email has been sent to your email address.',
          { duration: 6000 }
        );
      } else {
        toast.success(
          'Your enquiry was submitted successfully, but we could not send the confirmation email. Our team will still receive your enquiry.',
          { duration: 7000 }
        );
      }

      // Reset form
      setFormData({
        propertyType: 'residential',
        landSize: '',
        landSizeUnit: 'sqft',
        securityRequirement: 'medium',
        budgetMin: '',
        budgetMax: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        preferredContactMethod: 'phone',
        description: '',
        fenceTypes: ['chain-link'],
      });
      setSelectedFiles([]);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not submit enquiry');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow={t('customerPortal')}
        title="Quotation"
        description="Fill in your fencing requirements below. Our team will review and prepare a quotation for you."
      />

      <form onSubmit={handleSubmit} className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Section title="Project Details" description="Property, size, security level, and preferred fence options.">
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectInput label="Property type" name="propertyType" value={formData.propertyType} onChange={handleChange}>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="industrial">Industrial</option>
                <option value="agricultural">Agricultural</option>
              </SelectInput>

              <SelectInput
                label="Security requirement"
                name="securityRequirement"
                value={formData.securityRequirement}
                onChange={handleChange}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </SelectInput>

              <TextInput
                label="Land size"
                type="number"
                min="0"
                name="landSize"
                value={formData.landSize}
                onChange={handleChange}
                placeholder="Example: 2400"
                required
              />

              <SelectInput label="Unit" name="landSizeUnit" value={formData.landSizeUnit} onChange={handleChange}>
                <option value="sqft">Square feet</option>
                <option value="sqm">Square meters</option>
                <option value="acres">Acres</option>
              </SelectInput>
            </div>

            <div className="mt-5">
              <span className="mb-3 block text-sm font-semibold text-slate-700">Fence type interest</span>
              <div className="grid gap-3 sm:grid-cols-2">
                {fenceTypes.map((type) => (
                  <label key={type.value} className="flex items-center gap-3 rounded-md border border-slate-200 px-3 py-3 text-sm font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={formData.fenceTypes.includes(type.value)}
                      onChange={() => handleFenceType(type.value)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                    />
                    {type.label}
                  </label>
                ))}
              </div>
            </div>
          </Section>

          <Section title="Location and Budget">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Address" icon={FiMapPin} name="address" value={formData.address} onChange={handleChange} placeholder="Street address" required />
              <TextInput label="City" name="city" value={formData.city} onChange={handleChange} placeholder="City" required />
              <TextInput label="State" name="state" value={formData.state} onChange={handleChange} placeholder="State" required />
              <TextInput label="PIN / ZIP code" name="zipCode" value={formData.zipCode} onChange={handleChange} placeholder="Postal code" />
              <TextInput label="Budget from" type="number" min="0" name="budgetMin" value={formData.budgetMin} onChange={handleChange} placeholder="Rs." />
              <TextInput label="Budget to" type="number" min="0" name="budgetMax" value={formData.budgetMax} onChange={handleChange} placeholder="Rs." />
            </div>
          </Section>

          <Section title="Notes and Photos">
            <TextArea
              label="Project notes"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell us about access, terrain, gates, security concerns, or preferred schedule."
              required
            />
            <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center transition hover:border-emerald-500 hover:bg-emerald-50">
              <FiUploadCloud className="mb-3 h-8 w-8 text-emerald-700" />
              <span className="text-sm font-semibold text-slate-900">Upload site photos</span>
              <span className="mt-1 text-xs text-slate-500">Images are attached by filename in this version.</span>
              <input
                type="file"
                multiple
                accept="image/*"
                className="sr-only"
                onChange={(e) => setSelectedFiles(Array.from(e.target.files || []))}
              />
            </label>
            {selectedFiles.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedFiles.map((file) => (
                  <span key={file.name} className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                    {file.name}
                  </span>
                ))}
              </div>
            )}
          </Section>
        </div>

        <aside className="space-y-6">
          <Section title="Contact Preference">
            <SelectInput
              label="Preferred contact method"
              name="preferredContactMethod"
              value={formData.preferredContactMethod}
              onChange={handleChange}
            >
              <option value="phone">Phone</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="email">Email</option>
            </SelectInput>
          </Section>

          <Section title="Review">
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <FiFileText className="h-5 w-5 text-emerald-700" />
                <span className="font-semibold text-slate-900">{formData.propertyType} project</span>
              </div>
              <div className="flex items-center gap-3">
                <FiShield className="h-5 w-5 text-emerald-700" />
                <span className="font-semibold text-slate-900">{formData.securityRequirement} security</span>
              </div>
              <p className="leading-6 text-slate-500">
                Double-check the site details before submitting. The admin team will review your quotation request and respond shortly.
              </p>
              <Button type="submit" icon={FiSend} className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit quotation'}
              </Button>
            </div>
          </Section>
        </aside>
      </form>
    </PageShell>
  );
}
