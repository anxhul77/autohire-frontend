export const RoleSelect = ({ register, error }) => {
  return (
    <div className="flex flex-col w-full">
      <label htmlFor="register-role" className="text-white mb-1">
        Role <span className="text-red-500">*</span>
      </label>

      <select
        id="register-role"
        {...register("role", { required: "Role is required" })}
        className="w-full px-3 py-2 rounded-md bg-black border border-slate-500 text-white outline-none stat-card
                   placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500
                   focus:border-orange-500"
        defaultValue=""
      >
        <option className="bg-black" value="" disabled>Select Role</option>
        <option className="bg-black" value="MANAGER">Manager</option>
        <option className="bg-black" value="CANDIDATE">Candidate</option>
      </select>

      {error?.role && (
        <p className="text-red-500 text-sm mt-1">{error.role.message}</p>
      )}
    </div>
  );
};
