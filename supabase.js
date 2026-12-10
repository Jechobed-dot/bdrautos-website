alert(typeof window.supabase);
alert("supabase.js is running");
if (!window.supabase) {
    alert("supabase library did not load.");
} else {
    window.supabaseClient = window.supabase.createClient(
        "https://kqlhlxuiwazbjjgzsmqv.supabase.co",
        "sb_publishable__HI_EU2XR3uwmQz9hf2WXA_923wiXz0"
    );
    alert(typeof window.supabaseClient);
    alert("Supabase client created: " + !!window.supabaseClient);
}