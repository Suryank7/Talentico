/* eslint-disable react/prop-types */
import { Heart, MapPinIcon, Trash2Icon } from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Link } from "react-router-dom";
import useFetch from "@/hooks/use-fetch";
import { deleteJob, saveJob } from "@/api/apiJobs";
import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { BarLoader } from "react-spinners";

const JobCard = ({
  job,
  savedInit = false,
  onJobAction = () => {},
  isMyJob = false,
}) => {
  const [saved, setSaved] = useState(savedInit);

  const { user } = useUser();

  const { loading: loadingDeleteJob, fn: fnDeleteJob } = useFetch(deleteJob, {
    job_id: job.id,
  });

  const { loading: loadingSavedJob, fn: fnSavedJob } = useFetch(saveJob, {
    alreadySaved: saved,
  });

  const handleSaveJob = async () => {
    await fnSavedJob({
      user_id: user.id,
      job_id: job.id,
    });
    setSaved((prev) => !prev);
    onJobAction();
  };

  const handleDeleteJob = async () => {
    await fnDeleteJob();
    onJobAction();
  };

  useEffect(() => {
    setSaved(savedInit);
  }, [savedInit]);

  return (
    <Card className="flex flex-col h-full bg-card/50 backdrop-blur-sm border-white/10 hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      {loadingDeleteJob && (
        <BarLoader className="absolute top-0 left-0 right-0 z-50" width={"100%"} color="#36d7b7" />
      )}
      
      <CardHeader className="flex flex-row gap-4 items-start pb-2 relative z-10">
        {job.company && (
          <div className="p-2 bg-white rounded-lg shadow-sm shrink-0">
             <img src={job.company.logo_url} className="h-10 w-10 object-contain" alt={job.company.name} />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <CardTitle className="font-bold text-lg sm:text-xl truncate leading-tight mb-1 group-hover:text-blue-400 transition-colors">
            {job.title}
          </CardTitle>
          {job.company && (
             <p className="text-sm text-muted-foreground font-medium truncate">{job.company.name}</p>
          )}
        </div>
        
        {isMyJob && (
          <Trash2Icon
            size={18}
            className="text-muted-foreground hover:text-red-500 cursor-pointer transition-colors shrink-0 mt-1"
            onClick={handleDeleteJob}
          />
        )}
      </CardHeader>

      <CardContent className="flex flex-col gap-4 flex-1 relative z-10 pt-2">
        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5 bg-secondary/50 px-2.5 py-1 rounded-full border border-secondary">
            <MapPinIcon size={14} className="text-blue-400" /> 
            {job.location}
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {job.description.replace(/<[^>]*>?/gm, "")}
        </p>
      </CardContent>

      <CardFooter className="flex gap-3 pt-4 relative z-10">
        <Link to={`/job/${job.id}`} className="flex-1">
          <Button variant="secondary" className="w-full hover:bg-blue-600 hover:text-white transition-colors">
            More Details
          </Button>
        </Link>
        {!isMyJob && (
          <Button
            variant="ghost"
            className="w-12 h-10 px-0 border border-input/50 bg-background/50 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/50"
            onClick={handleSaveJob}
            disabled={loadingSavedJob}
          >
            {saved ? (
              <Heart size={20} fill="#ef4444" stroke="#ef4444" />
            ) : (
              <Heart size={20} />
            )}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default JobCard;
