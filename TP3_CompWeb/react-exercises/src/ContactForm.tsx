import { useState } from 'react';
import { z } from 'zod';


const contactSchema = z.object({
    name: z.string()
        .min(2, { message: 'Minimum 2 caractères' }),

    email: z.string()
        .min(1, { message: 'Email requis' })
        .email({ message: 'Email invalide' }),

    phone: z.string()
        .regex(/^0[1-9]\d{8}$/, { message: 'Téléphone invalide (10 chiffres)' }),

    message: z.string()
        .min(10, { message: 'Minimum 10 caractères' })
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitSuccess, setSubmitSuccess] = useState(false);


    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setSubmitSuccess(false);
    };


    const validateField = () => {
        const result = contactSchema.safeParse(formData);

        if (!result.success) {
            const fieldErrors: Record<string, string> = {};

            result.error.issues.forEach(err => {
                if (err.path[0]) {
                    fieldErrors[err.path[0].toString()] = err.message;
                }
            });

            setErrors(fieldErrors);
        }
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const result = contactSchema.safeParse(formData);

        if (!result.success) {
            const fieldErrors: Record<string, string> = {};

            result.error.issues.forEach(err => {
                if (err.path[0]) {
                    fieldErrors[err.path[0].toString()] = err.message;
                }
            });

            setErrors(fieldErrors);
            return;
        }


        setSubmitSuccess(true);
        setErrors({});

        // Reset formulaire
        setFormData({
            name: '',
            email: '',
            phone: '',
            message: ''
        });
    };


    const isFormValid = contactSchema.safeParse(formData).success;

    return (
        <form onSubmit={handleSubmit}>

            {/* Nom */}
            <div>
                <label>Nom complet :</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={validateField}
                />
                {errors.name && <p className="error">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
                <label>Email :</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={validateField}
                />
                {errors.email && <p className="error">{errors.email}</p>}
            </div>

            {/* Téléphone */}
            <div>
                <label>Téléphone :</label>
                <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={validateField}
                />
                {errors.phone && <p className="error">{errors.phone}</p>}
            </div>

            {/* Message */}
            <div>
                <label>Message :</label>
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={validateField}
                />
                {errors.message && <p className="error">{errors.message}</p>}
            </div>

            <button type="submit" disabled={!isFormValid}>
                Envoyer
            </button>

            {submitSuccess && (
                <p style={{ color: 'green' }}>
                    Message envoyé avec succès !
                </p>
            )}
        </form>
    );
}