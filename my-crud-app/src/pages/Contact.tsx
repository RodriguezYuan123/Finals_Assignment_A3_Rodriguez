import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useState } from "react";
import Modal from "../components/Modal";

type ContactValues = { sender: string; message: string };

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactValues>();
  const [modalData, setModalData] = useState<ContactValues | null>(null);

  const onSubmit: SubmitHandler<ContactValues> = (data) => {
    setModalData(data);
    reset(); // Clear the form after successful submission
  };
  return (
    <div className="glass-panel" style={{ marginTop: '2rem', maxWidth: '600px', margin: '2rem auto' }}>
      <h1>Contact Me</h1>
      <p>Feel free to reach out to me for collaborations and projects!</p>
      
      {/* Form implementation using react-hook-form */}
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="sender">Sender Name</label>
          <input 
            type="text" 
            id="sender" 
            placeholder="Your Name" 
            {...register("sender", { required: "Sender Name is required" })}
            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)' }}
          />
          {errors.sender && <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.sender.message}</span>}
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="message">Message</label>
          <textarea 
            id="message" 
            rows={5} 
            placeholder="Your Message..."
            {...register("message", { required: "Message is required", minLength: { value: 10, message: "Message must be at least 10 characters" } })}
            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', fontFamily: 'inherit' }}
          />
          {errors.message && <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.message.message}</span>}
        </div>
        
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Send Message</button>
      </form>

      <Modal 
        isOpen={!!modalData} 
        onClose={() => setModalData(null)}
        title="Message Sent Successfully"
      >
        {modalData && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <strong>From:</strong> 
              <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-color)' }}>{modalData.sender}</p>
            </div>
            <div>
              <strong>Message:</strong> 
              <p style={{ margin: '0.25rem 0 0 0', padding: '1rem', background: 'var(--surface-color)', borderRadius: '8px', border: '1px solid var(--border-color)', color: 'var(--text-color)' }}>
                {modalData.message}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
