import { Footer } from "@/components/footer";
import Navbar from "@/components/navbar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MoreVertical, User } from "lucide-react";
import React from "react";

function Page() {
  return (
    <>
      <div className="w-full max-w-4xl mx-auto spcae-y-5 mb-10">
        <Navbar />
        <div className="space-y-5">
          <div className="flex w-full justify-between items-center mt-10">
            <h1 className="text-lg font-medium">Users</h1>
            <Button>Add User</Button>
          </div>
          <div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Info</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <div className="flex gap-2 items-center">
                      <Avatar>
                        <AvatarImage src={"/banner.jpg"} />
                        <AvatarFallback>
                          <User />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h1>Aseer</h1>
                        <h3 className="text-xs text-muted-foreground">
                          aseer@gmail.com
                        </h3>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge>Admin</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge>IT</Badge>
                  </TableCell>
                  <TableCell>
                    <MoreVertical />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="flex gap-2 items-center">
                      <Avatar>
                        <AvatarImage src={"/banner.jpg"} />
                        <AvatarFallback>
                          <User />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h1>Aseer</h1>
                        <h3 className="text-xs text-muted-foreground">
                          aseer@gmail.com
                        </h3>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge>Admin</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge>IT</Badge>
                  </TableCell>
                  <TableCell>
                    <MoreVertical />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="flex gap-2 items-center">
                      <Avatar>
                        <AvatarImage src={"/banner.jpg"} />
                        <AvatarFallback>
                          <User />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h1>Aseer</h1>
                        <h3 className="text-xs text-muted-foreground">
                          aseer@gmail.com
                        </h3>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge>Admin</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge>IT</Badge>
                  </TableCell>
                  <TableCell>
                    <MoreVertical />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="flex gap-2 items-center">
                      <Avatar>
                        <AvatarImage src={"/banner.jpg"} />
                        <AvatarFallback>
                          <User />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h1>Aseer</h1>
                        <h3 className="text-xs text-muted-foreground">
                          aseer@gmail.com
                        </h3>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge>Admin</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge>IT</Badge>
                  </TableCell>
                  <TableCell>
                    <MoreVertical />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="flex gap-2 items-center">
                      <Avatar>
                        <AvatarImage src={"/banner.jpg"} />
                        <AvatarFallback>
                          <User />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h1>Aseer</h1>
                        <h3 className="text-xs text-muted-foreground">
                          aseer@gmail.com
                        </h3>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge>Admin</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge>IT</Badge>
                  </TableCell>
                  <TableCell>
                    <MoreVertical />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="flex gap-2 items-center">
                      <Avatar>
                        <AvatarImage src={"/banner.jpg"} />
                        <AvatarFallback>
                          <User />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h1>Aseer</h1>
                        <h3 className="text-xs text-muted-foreground">
                          aseer@gmail.com
                        </h3>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge>Admin</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge>IT</Badge>
                  </TableCell>
                  <TableCell>
                    <MoreVertical size={20} />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Page;
