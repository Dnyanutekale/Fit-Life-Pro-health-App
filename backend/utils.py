# Health Calculation Utilities

def calculate_bmi(weight_kg, height_cm):
    """Calculate Body Mass Index"""
    height_m = height_cm / 100
    bmi = weight_kg / (height_m ** 2)
    
    category = "Normal"
    if bmi < 18.5: category = "Underweight"
    elif 25 <= bmi < 30: category = "Overweight"
    elif bmi >= 30: category = "Obese"
    
    return round(bmi, 2), category

def calculate_body_fat(bmi, age, gender):
    """
    US Navy Method or BMI-based estimation
    gender: 1 for male, 0 for female
    """
    # Simple BMI-based formula
    body_fat = (1.20 * bmi) + (0.23 * age) - (10.8 * gender) - 5.4
    return round(body_fat, 2)

def get_diet_recommendation(goal, bmi_category):
    recommendations = {
        "Weight Loss": "Focus on high-protein, calorie-deficit meals. Increase fiber intake.",
        "Muscle Gain": "High calorie and high protein diet. Focus on complex carbohydrates.",
        "Maintain": "Balanced macronutrients. Focus on whole foods and hydration."
    }
    return recommendations.get(goal, "Consult with a nutritionist for personalized plans.")
